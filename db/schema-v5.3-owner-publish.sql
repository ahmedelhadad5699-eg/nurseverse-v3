-- NurseVerse V3 — owner publish gate + transition enforcement.
--
-- NOT APPLIED by writing this file. Ahmed (or whoever holds the Supabase
-- dashboard) applies it in the SQL editor, then assigns the owner role to
-- his own account (see the commented statement at the bottom — the user
-- id comes from Authentication → Users in the dashboard, never from the
-- client).
--
-- What this fixes in schema-v4.2:
--   1. The insert policy checked only the destination stage against the
--      role. A publisher could insert draft → published directly,
--      skipping clinical and safety review, and any reviewer could claim
--      any from_stage. Transitions are now enumerated.
--   2. reviewer_name / credentials were client-supplied and unchecked:
--      a reviewer could sign with somebody else's name. The name must now
--      equal the display_name the server holds for the account.
--   3. There was no owner role and no reject path. The owner (Ahmed) is
--      the publish gate: approved → published, and reject approved /
--      published back to draft with a mandatory reason. The owner does
--      NOT bypass clinical/safety review — earlier stages still belong
--      to author / clinical_reviewer / safety_reviewer.

alter table public.reviewer_roles
  drop constraint if exists reviewer_roles_role_check;
alter table public.reviewer_roles
  add constraint reviewer_roles_role_check
  check (role in ('author', 'clinical_reviewer', 'safety_reviewer', 'publisher', 'owner'));

alter table public.clinical_reviews
  drop constraint if exists clinical_reviews_reviewer_role_check;
alter table public.clinical_reviews
  add constraint clinical_reviews_reviewer_role_check
  check (reviewer_role in ('author', 'clinical_reviewer', 'safety_reviewer', 'publisher', 'owner'));

-- Current stage lookup for the policy. SECURITY DEFINER so the policy
-- does not recurse into clinical_reviews' own RLS; it returns only a
-- stage string for one item, which is already publicly readable.
create or replace function public.clinical_review_stage(p_item_id text)
returns text
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select to_stage from public.clinical_reviews
      where item_id = p_item_id
      order by decided_at desc
      limit 1),
    'draft'
  );
$$;
revoke all on function public.clinical_review_stage(text) from public;
grant execute on function public.clinical_review_stage(text) to authenticated;

drop policy if exists clinical_reviews_insert on public.clinical_reviews;
create policy clinical_reviews_insert on public.clinical_reviews
  for insert to authenticated
  with check (
    reviewer_id = auth.uid()
    -- Role and name are what the server holds for this account.
    and exists (
      select 1 from public.reviewer_roles r
      where r.user_id = auth.uid()
        and r.role = reviewer_role
        and r.display_name = reviewer_name
        and (
          -- Submit for clinical review.
          (r.role = 'author' and from_stage = 'draft' and to_stage = 'clinical_review' and decision = 'advance')
          -- Clinical pass, or send back to draft with a reason.
          or (r.role = 'clinical_reviewer' and from_stage = 'clinical_review' and to_stage = 'safety_review' and decision = 'advance')
          or (r.role = 'clinical_reviewer' and from_stage = 'clinical_review' and to_stage = 'draft' and decision = 'reject' and length(btrim(coalesce(notes, ''))) >= 3)
          -- Safety pass, or send back to draft with a reason.
          or (r.role = 'safety_reviewer' and from_stage = 'safety_review' and to_stage = 'approved' and decision = 'advance')
          or (r.role = 'safety_reviewer' and from_stage = 'safety_review' and to_stage = 'draft' and decision = 'reject' and length(btrim(coalesce(notes, ''))) >= 3)
          -- Publish gate: only from approved. Owner or publisher.
          or (r.role in ('owner', 'publisher') and from_stage = 'approved' and to_stage = 'published' and decision = 'advance')
          or (r.role in ('owner', 'publisher') and from_stage = 'published' and to_stage = 'retired' and decision = 'advance')
          -- Owner rejection: back to draft, reason mandatory. A publisher
          -- cannot reject; that decision is the owner's.
          or (r.role = 'owner' and from_stage in ('approved', 'published') and to_stage = 'draft' and decision = 'reject' and length(btrim(coalesce(notes, ''))) >= 3)
        )
    )
    -- The claimed from_stage must be the record's actual current stage
    -- (draft when no decision exists yet), so history cannot be forked
    -- by replaying an old transition.
    and from_stage = public.clinical_review_stage(item_id)
  );

-- Assign the owner role (run once, dashboard SQL editor, after Ahmed has
-- created his account in the app and confirmed the email). Replace the
-- uuid with his auth.users id and the name with his display name:
--
-- insert into public.reviewer_roles (user_id, display_name, role)
-- values ('<ahmed-auth-user-uuid>', '<display name>', 'owner')
-- on conflict (user_id) do update
--   set role = 'owner', display_name = excluded.display_name;
