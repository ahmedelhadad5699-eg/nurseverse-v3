-- NurseVerse V3 — Phase 7I: certificates anyone can check without an account.
--
-- A certificate that only exists in the learner's browser is a screenshot, not a
-- record. This table holds issued certificates so that the public id on the
-- document resolves to the same facts for an employer with no account.
--
-- Two rules are enforced here rather than in the UI:
--   1. The issued facts are immutable. There is no update policy at all: a later
--      certificate supersedes an older one by pointing at it, and a revocation
--      writes a new row that says so. Nothing can rewrite what was issued.
--   2. Only the account the certificate belongs to can issue it, and only for
--      itself: the insert policy pins learner_id to the authenticated user.

create table if not exists public.certificates (
  public_id text primary key check (public_id ~ '^NV-[A-Z2-9]{4}-[A-Z2-9]{4}$'),
  learner_id uuid not null references auth.users (id) on delete cascade,
  learner_name text not null check (length(btrim(learner_name)) between 2 and 120),
  definition_id text not null,
  definition_title text not null,
  definition_version text not null,
  issued_at timestamptz not null,
  status text not null default 'active' check (status in ('active', 'superseded', 'revoked')),
  superseded_by text references public.certificates (public_id),
  revoked_reason text,
  overall integer not null check (overall between 0 and 100),
  requirements jsonb not null,
  evidence_ids text[] not null default '{}',
  disclaimer text not null,
  created_at timestamptz not null default now()
);

create index if not exists certificates_learner_idx on public.certificates (learner_id, issued_at desc);

alter table public.certificates enable row level security;

-- Reading is public: that is the point of a verifiable record.
drop policy if exists certificates_public_read on public.certificates;
create policy certificates_public_read on public.certificates
  for select to anon, authenticated
  using (true);

drop policy if exists certificates_self_issue on public.certificates;
create policy certificates_self_issue on public.certificates
  for insert to authenticated
  with check (learner_id = auth.uid());

-- No update or delete policy: issued facts stay as issued.
revoke all on public.certificates from anon, authenticated;
grant select on public.certificates to anon, authenticated;
grant insert on public.certificates to authenticated;
