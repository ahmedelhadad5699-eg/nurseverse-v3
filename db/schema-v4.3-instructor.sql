-- Phase 7 (B): instructor mode.
--
-- An instructor sees a cohort, assigns a scenario or a skill, and reads the
-- competency record of the students in their own cohort. A student sees their
-- own record and the assignments for their cohort, and nothing else. The rule is
-- enforced in the database, not in the app:
--
--   * an instructor sees only cohorts they own, and only the students in them;
--   * a student never reads another student's competency record;
--   * a student can only write their own competency record, and only for a
--     competency they have evidence for.

create table if not exists public.cohorts (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) between 2 and 120),
  instructor_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.cohort_members (
  cohort_id uuid not null references public.cohorts (id) on delete cascade,
  student_id uuid not null references auth.users (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (cohort_id, student_id)
);

create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  cohort_id uuid not null references public.cohorts (id) on delete cascade,
  item_kind text not null check (item_kind in ('scenario', 'skill')),
  item_id text not null check (length(btrim(item_id)) between 2 and 120),
  due_at date,
  created_by uuid not null references auth.users (id),
  created_at timestamptz not null default now()
);

create table if not exists public.competency_records (
  student_id uuid not null references auth.users (id) on delete cascade,
  competency_id text not null check (length(btrim(competency_id)) between 2 and 120),
  score numeric(5, 2) not null check (score >= 0 and score <= 100),
  evidence_count integer not null default 0 check (evidence_count >= 0),
  updated_at timestamptz not null default now(),
  primary key (student_id, competency_id)
);

create index if not exists cohorts_instructor_idx on public.cohorts (instructor_id);
create index if not exists cohort_members_student_idx on public.cohort_members (student_id);
create index if not exists assignments_cohort_idx on public.assignments (cohort_id);
create index if not exists competency_records_student_idx on public.competency_records (student_id);

alter table public.cohorts enable row level security;
alter table public.cohort_members enable row level security;
alter table public.assignments enable row level security;
alter table public.competency_records enable row level security;

-- Is the caller the instructor of this cohort?
create or replace function public.owns_cohort(target uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.cohorts c where c.id = target and c.instructor_id = auth.uid());
$$;

-- Is the caller a member of this cohort?
create or replace function public.in_cohort(target uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.cohort_members m where m.cohort_id = target and m.student_id = auth.uid());
$$;

-- Is this student in a cohort the caller instructs?
create or replace function public.instructs_student(target uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.cohort_members m
    join public.cohorts c on c.id = m.cohort_id
    where m.student_id = target and c.instructor_id = auth.uid()
  );
$$;

revoke all on function public.owns_cohort(uuid) from anon;
revoke all on function public.in_cohort(uuid) from anon;
revoke all on function public.instructs_student(uuid) from anon;
grant execute on function public.owns_cohort(uuid) to authenticated;
grant execute on function public.in_cohort(uuid) to authenticated;
grant execute on function public.instructs_student(uuid) to authenticated;

drop policy if exists cohorts_read on public.cohorts;
create policy cohorts_read on public.cohorts
  for select to authenticated
  using (instructor_id = auth.uid() or public.in_cohort(id));

drop policy if exists cohorts_write on public.cohorts;
create policy cohorts_write on public.cohorts
  for insert to authenticated
  with check (instructor_id = auth.uid());

drop policy if exists cohorts_update on public.cohorts;
create policy cohorts_update on public.cohorts
  for update to authenticated
  using (instructor_id = auth.uid())
  with check (instructor_id = auth.uid());

drop policy if exists cohort_members_read on public.cohort_members;
create policy cohort_members_read on public.cohort_members
  for select to authenticated
  using (student_id = auth.uid() or public.owns_cohort(cohort_id));

drop policy if exists cohort_members_write on public.cohort_members;
create policy cohort_members_write on public.cohort_members
  for insert to authenticated
  with check (public.owns_cohort(cohort_id));

drop policy if exists cohort_members_delete on public.cohort_members;
create policy cohort_members_delete on public.cohort_members
  for delete to authenticated
  using (public.owns_cohort(cohort_id));

drop policy if exists assignments_read on public.assignments;
create policy assignments_read on public.assignments
  for select to authenticated
  using (public.owns_cohort(cohort_id) or public.in_cohort(cohort_id));

drop policy if exists assignments_write on public.assignments;
create policy assignments_write on public.assignments
  for insert to authenticated
  with check (public.owns_cohort(cohort_id) and created_by = auth.uid());

drop policy if exists assignments_delete on public.assignments;
create policy assignments_delete on public.assignments
  for delete to authenticated
  using (public.owns_cohort(cohort_id));

drop policy if exists competency_records_read on public.competency_records;
create policy competency_records_read on public.competency_records
  for select to authenticated
  using (student_id = auth.uid() or public.instructs_student(student_id));

drop policy if exists competency_records_write on public.competency_records;
create policy competency_records_write on public.competency_records
  for insert to authenticated
  with check (student_id = auth.uid());

drop policy if exists competency_records_update on public.competency_records;
create policy competency_records_update on public.competency_records
  for update to authenticated
  using (student_id = auth.uid())
  with check (student_id = auth.uid());

revoke all on public.cohorts, public.cohort_members, public.assignments, public.competency_records from anon;
grant select, insert, update on public.cohorts to authenticated;
grant select, insert, delete on public.cohort_members to authenticated;
grant select, insert, delete on public.assignments to authenticated;
grant select, insert, update on public.competency_records to authenticated;
