-- Phase 7 follow-up: student accounts, synced competency records, and cohort
-- management from the app.
--
-- A competency record that exists only on the student's device is not a record.
-- The student signs in with their own Supabase Auth account, writes their own
-- competency rows through the authenticated path, and can pull them back down on
-- any device. The instructor reads those rows for their own cohort only.
--
-- Two new pieces:
--   * public.student_profiles — the name and email a student shows their
--     instructor, written by the student, read by the student and by an
--     instructor who has them in a cohort;
--   * public.add_cohort_member_by_email — a security-definer function so an
--     instructor can add a student by email without any read access to
--     auth.users, and with no way to learn whether an email exists unless they
--     own the cohort.

create table if not exists public.student_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null check (position('@' in email) > 1 and length(email) <= 200),
  display_name text check (display_name is null or length(btrim(display_name)) <= 120),
  updated_at timestamptz not null default now()
);

alter table public.student_profiles enable row level security;

drop policy if exists student_profiles_read on public.student_profiles;
create policy student_profiles_read on public.student_profiles
  for select to authenticated
  using (user_id = auth.uid() or public.instructs_student(user_id));

drop policy if exists student_profiles_write on public.student_profiles;
create policy student_profiles_write on public.student_profiles
  for insert to authenticated
  with check (user_id = auth.uid());

drop policy if exists student_profiles_update on public.student_profiles;
create policy student_profiles_update on public.student_profiles
  for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

revoke all on public.student_profiles from anon;
grant select, insert, update on public.student_profiles to authenticated;

-- Add a student to a cohort by email. The caller must own the cohort; the
-- function returns 'added', 'already_member', 'not_found' or 'forbidden' and
-- never returns the student's user id or any other account detail.
create or replace function public.add_cohort_member_by_email(target_cohort uuid, student_email text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  found_id uuid;
begin
  if auth.uid() is null then
    return 'forbidden';
  end if;
  if not exists (select 1 from public.cohorts c where c.id = target_cohort and c.instructor_id = auth.uid()) then
    return 'forbidden';
  end if;
  select u.id into found_id from auth.users u where lower(u.email) = lower(btrim(student_email)) limit 1;
  if found_id is null then
    return 'not_found';
  end if;
  if exists (select 1 from public.cohort_members m where m.cohort_id = target_cohort and m.student_id = found_id) then
    return 'already_member';
  end if;
  insert into public.cohort_members (cohort_id, student_id) values (target_cohort, found_id);
  return 'added';
end;
$$;

revoke all on function public.add_cohort_member_by_email(uuid, text) from anon;
grant execute on function public.add_cohort_member_by_email(uuid, text) to authenticated;

-- A student writes their own competency row; the identity comes from the token,
-- so the client cannot claim to be somebody else even if it tries.
drop policy if exists competency_records_write on public.competency_records;
create policy competency_records_write on public.competency_records
  for insert to authenticated
  with check (student_id = auth.uid());

drop policy if exists competency_records_update on public.competency_records;
create policy competency_records_update on public.competency_records
  for update to authenticated
  using (student_id = auth.uid())
  with check (student_id = auth.uid());
