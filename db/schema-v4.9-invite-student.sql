-- v4.9 — instructor-invite: the instructor creates the student account.
--
-- Supabase's built-in email sender is rate limited (a handful per hour), so a
-- school cannot onboard a class by email confirmation. The instructor creates
-- the account instead: already confirmed, with a one-time temporary password
-- handed over in person. The student must change it on first sign-in.
--
-- The function is security definer (it has to write auth.users), so it checks
-- the caller owns the cohort before doing anything, and it refuses an email that
-- already has an account. The temporary password is returned once, to the
-- caller, and is never written to a table or a log.
create extension if not exists pgcrypto with schema extensions;

alter table public.student_profiles
  add column if not exists must_change_password boolean not null default false;

create or replace function public.invite_student_to_cohort(
  target_cohort uuid,
  student_email text,
  student_name text default null
)
returns table (student_id uuid, temp_password text)
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  new_id uuid := gen_random_uuid();
  clean_email text := lower(btrim(student_email));
  password text;
begin
  if auth.uid() is null then
    raise exception 'not signed in' using errcode = '28000';
  end if;
  if not exists (select 1 from public.cohorts c where c.id = target_cohort and c.instructor_id = auth.uid()) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  if clean_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' then
    raise exception 'invalid email' using errcode = '22023';
  end if;
  if exists (select 1 from auth.users u where lower(u.email) = clean_email) then
    raise exception 'already_registered' using errcode = '23505';
  end if;

  -- 16 random bytes, base64, stripped to a password the student can type.
  password := 'Nv' || replace(replace(replace(encode(gen_random_bytes(12), 'base64'), '/', 'x'), '+', 'y'), '=', '') || '9';

  insert into auth.users (
    id, instance_id, aud, role, email, encrypted_password,
    email_confirmed_at, created_at, updated_at,
    raw_app_meta_data, raw_user_meta_data, is_sso_user, is_anonymous,
    confirmation_token, recovery_token, email_change, email_change_token_new,
    email_change_token_current, phone_change, phone_change_token, reauthentication_token
  ) values (
    new_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', clean_email,
    crypt(password, gen_salt('bf')),
    now(), now(), now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    jsonb_build_object('full_name', coalesce(student_name, '')),
    false, false,
    '', '', '', '', '', '', '', ''
  );

  insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values (
    gen_random_uuid(), new_id, new_id::text,
    jsonb_build_object('sub', new_id::text, 'email', clean_email, 'email_verified', true),
    'email', now(), now(), now()
  );

  insert into public.student_profiles (user_id, email, display_name, must_change_password, updated_at)
  values (new_id, clean_email, nullif(btrim(coalesce(student_name, '')), ''), true, now())
  on conflict (user_id) do update set email = excluded.email, must_change_password = true, updated_at = now();

  insert into public.cohort_members (cohort_id, student_id)
  values (target_cohort, new_id)
  on conflict do nothing;

  return query select new_id, password;
end
$$;

revoke all on function public.invite_student_to_cohort(uuid, text, text) from anon;
grant execute on function public.invite_student_to_cohort(uuid, text, text) to authenticated;
