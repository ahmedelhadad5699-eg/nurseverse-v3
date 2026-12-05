-- Phase 6.5 follow-up: clinical review records live in Postgres behind RLS.
--
-- The browser is display only. A review decision is written by a signed-in
-- reviewer through Supabase Auth, and the row records who signed it, in which
-- role, at which stage, with the source, version and notes. The table is
-- append-only: there is no update or delete grant, so history cannot be
-- rewritten, only added to.
--
-- The role that may move a record into a stage is the one the workflow in
-- src/engine/clinicalReview.ts requires (ROLE_FOR_STAGE), not a role of our own:
--
--   into clinical_review  → author            (the author submits for review)
--   into safety_review    → clinical_reviewer (the clinician signs the content)
--   into approved         → safety_reviewer   (the safety pass signs it)
--   into published        → publisher
--   into retired          → publisher

create table if not exists public.reviewer_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (length(btrim(display_name)) between 3 and 120),
  role text not null check (role in ('author', 'clinical_reviewer', 'safety_reviewer', 'publisher')),
  granted_at timestamptz not null default now()
);

alter table public.reviewer_roles enable row level security;

drop policy if exists reviewer_roles_self_read on public.reviewer_roles;
create policy reviewer_roles_self_read on public.reviewer_roles
  for select to authenticated
  using (user_id = auth.uid());

revoke all on public.reviewer_roles from anon, authenticated;
grant select on public.reviewer_roles to authenticated;

create table if not exists public.clinical_reviews (
  id uuid primary key default gen_random_uuid(),
  item_id text not null check (length(btrim(item_id)) between 2 and 120),
  item_kind text not null check (item_kind in ('skill', 'scenario', 'lesson', 'question')),
  version text not null check (length(btrim(version)) between 1 and 40),
  from_stage text not null check (from_stage in ('draft', 'clinical_review', 'safety_review', 'approved', 'published', 'retired')),
  to_stage text not null check (to_stage in ('draft', 'clinical_review', 'safety_review', 'approved', 'published', 'retired')),
  decision text not null check (decision in ('advance', 'revise', 'reject')),
  reviewer_id uuid not null references auth.users (id),
  reviewer_name text not null check (length(btrim(reviewer_name)) between 3 and 120),
  reviewer_role text not null check (reviewer_role in ('author', 'clinical_reviewer', 'safety_reviewer', 'publisher')),
  source text check (source is null or length(source) <= 400),
  reference text check (reference is null or length(reference) <= 400),
  notes text check (notes is null or length(notes) <= 4000),
  decided_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists clinical_reviews_item_idx
  on public.clinical_reviews (item_id, decided_at desc);

alter table public.clinical_reviews enable row level security;

drop policy if exists clinical_reviews_read on public.clinical_reviews;
create policy clinical_reviews_read on public.clinical_reviews
  for select to anon, authenticated
  using (true);

drop policy if exists clinical_reviews_insert on public.clinical_reviews;
create policy clinical_reviews_insert on public.clinical_reviews
  for insert to authenticated
  with check (
    reviewer_id = auth.uid()
    and reviewer_role = (select r.role from public.reviewer_roles r where r.user_id = auth.uid())
    and exists (
      select 1 from public.reviewer_roles r
      where r.user_id = auth.uid()
        and (
          (r.role = 'author' and to_stage = 'clinical_review')
          or (r.role = 'clinical_reviewer' and to_stage = 'safety_review')
          or (r.role = 'safety_reviewer' and to_stage = 'approved')
          or (r.role = 'publisher' and to_stage in ('published', 'retired'))
        )
    )
  );

revoke all on public.clinical_reviews from anon, authenticated;
grant select on public.clinical_reviews to anon, authenticated;
grant insert on public.clinical_reviews to authenticated;

-- Current stage per item: the newest decision wins, and nothing else in the
-- table can move an item. Read-only, evaluated with the caller's permissions.
create or replace view public.clinical_review_current
with (security_invoker = true) as
select distinct on (item_id)
  item_id,
  item_kind,
  version,
  to_stage as stage,
  decision,
  reviewer_name,
  reviewer_role,
  decided_at
from public.clinical_reviews
order by item_id, decided_at desc;

grant select on public.clinical_review_current to anon, authenticated;

-- Applied as ALTERs for the first deployment, when the tables already exist.
alter table public.reviewer_roles drop constraint if exists reviewer_roles_role_check;
alter table public.reviewer_roles add constraint reviewer_roles_role_check
  check (role in ('author', 'clinical_reviewer', 'safety_reviewer', 'publisher'));
alter table public.clinical_reviews drop constraint if exists clinical_reviews_reviewer_role_check;
alter table public.clinical_reviews add constraint clinical_reviews_reviewer_role_check
  check (reviewer_role in ('author', 'clinical_reviewer', 'safety_reviewer', 'publisher'));
