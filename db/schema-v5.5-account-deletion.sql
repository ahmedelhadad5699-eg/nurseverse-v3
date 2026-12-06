-- NurseVerse V3 — self-service account deletion (Phase 8)
--
-- Apply in the Supabase SQL Editor (owner step, like v5.3/v5.4).
-- Until this is applied, the app's Delete Account flow reports
-- honestly that server deletion is not switched on yet and never
-- claims the account was deleted.
--
-- delete_my_account():
--   * authenticated callers only; deletes ONLY auth.uid()'s account;
--   * learner rows cascade from auth.users (progress, competency,
--     profile, certificates, community, competitions — see the
--     on-delete-cascade foreign keys in schema.sql / v4 / v5.4);
--   * accounts holding reviewer or instructor audit records
--     (clinical_reviews.reviewer_id, assignments.created_by — the two
--     foreign keys without cascade) are reported as `blocked`
--     instead of silently erasing the audit trail; the owner handles
--     those in the dashboard;
--   * returns jsonb {status: 'deleted'|'blocked'|'not_authenticated'}.
--
-- Security: SECURITY DEFINER is required to delete from auth.users,
-- so the function is locked down — search_path pinned, EXECUTE
-- revoked from public/anon, granted to authenticated only, and the
-- target id comes from auth.uid() inside the function, never from a
-- caller-supplied parameter.

create or replace function public.delete_my_account()
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  uid uuid := auth.uid();
  blocked boolean := false;
begin
  if uid is null then
    return jsonb_build_object('status', 'not_authenticated');
  end if;

  if to_regclass('public.reviewer_roles') is not null then
    execute 'select exists (select 1 from public.reviewer_roles where user_id = $1 and role in (''owner'', ''publisher''))'
      into blocked using uid;
    if blocked then
      return jsonb_build_object(
        'status', 'blocked',
        'reason', 'This account holds owner/publisher control. Transfer or remove that role in the dashboard before deletion, so publish control is not lost. Your account was NOT deleted.'
      );
    end if;
  end if;

  if to_regclass('public.clinical_reviews') is not null then
    execute 'select exists (select 1 from public.clinical_reviews where reviewer_id = $1)'
      into blocked using uid;
    if blocked then
      return jsonb_build_object(
        'status', 'blocked',
        'reason', 'This account holds clinical review records that must be handled by the owner before deletion. Your account was NOT deleted.'
      );
    end if;
  end if;

  if to_regclass('public.assignments') is not null then
    execute 'select exists (select 1 from public.assignments where created_by = $1)'
      into blocked using uid;
    if blocked then
      return jsonb_build_object(
        'status', 'blocked',
        'reason', 'This account holds instructor assignment records that must be handled by the owner before deletion. Your account was NOT deleted.'
      );
    end if;
  end if;

  delete from auth.users where id = uid;

  return jsonb_build_object('status', 'deleted');
end;
$$;

revoke all on function public.delete_my_account() from public;
revoke all on function public.delete_my_account() from anon;
grant execute on function public.delete_my_account() to authenticated;
