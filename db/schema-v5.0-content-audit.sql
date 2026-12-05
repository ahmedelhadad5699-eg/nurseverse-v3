-- v5.0 — Phase 7A: content audit trail and reviewer credentials.
--
-- Two additions, both additive:
--
--   1. `clinical_reviews.reviewer_credentials` — the credentials the reviewer
--      held when they signed. The name alone is not a clinical review record;
--      an approval is only as good as the person behind it.
--
--   2. `public.content_audit` — an append-only trail of every content change
--      and every review decision. Append-only is enforced by grants, not by
--      convention: `authenticated` may select and insert, and there is no
--      update or delete policy at all, so no client can rewrite history.
--
-- `anon` keeps no grant on either, as everywhere else in this schema.

alter table public.clinical_reviews
  add column if not exists reviewer_credentials text;

-- The credentials a reviewer holds are recorded on their own role row, so the
-- app reads them back from the server at sign-in and a reviewer cannot type a
-- qualification they do not hold.
alter table public.reviewer_roles
  add column if not exists credentials text;
alter table public.reviewer_roles
  add column if not exists organisation text;

create table if not exists public.content_audit (
  id          uuid primary key default gen_random_uuid(),
  item_id     text not null check (length(btrim(item_id)) between 2 and 200),
  item_kind   text not null check (length(btrim(item_kind)) between 2 and 40),
  action      text not null check (action in ('create','modify','advance','revise','retire','restore','reject')),
  actor_id    uuid references auth.users (id) on delete set null,
  actor_name  text not null check (length(btrim(actor_name)) between 1 and 200),
  actor_role  text,
  version     text not null,
  field       text,
  value_from  text,
  value_to    text,
  note        text,
  at          timestamptz not null default now()
);

create index if not exists content_audit_item_idx on public.content_audit (item_id, at desc);
create index if not exists content_audit_at_idx on public.content_audit (at desc);

alter table public.content_audit enable row level security;

-- Read: any signed-in account may read the trail (it is the audit record the
-- product shows; it holds no learner data).
drop policy if exists content_audit_read on public.content_audit;
create policy content_audit_read on public.content_audit
  for select to authenticated using (true);

-- Write: append only, and only as yourself. The actor is taken from the
-- session by the client and re-checked here against auth.uid().
drop policy if exists content_audit_append on public.content_audit;
create policy content_audit_append on public.content_audit
  for insert to authenticated with check (actor_id = auth.uid());

revoke all on public.content_audit from anon;
grant select, insert on public.content_audit to authenticated;
