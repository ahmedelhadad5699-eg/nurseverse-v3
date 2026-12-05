-- Phase 6.5 — AI proxy usage ledger.
-- One row per proxied model call: counts and outcome only, never prompt text.
-- The Edge Function writes with the service role; no client role can read or
-- write this table, so a learner cannot see other learners' activity.

create table if not exists public.ai_usage (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  session_id text not null,
  client_hash text not null,
  model text,
  prompt_chars int not null default 0,
  completion_chars int not null default 0,
  ok boolean not null default false,
  error_code text,
  latency_ms int
);

alter table public.ai_usage enable row level security;
revoke all on public.ai_usage from anon, authenticated;

create index if not exists ai_usage_session_time_idx on public.ai_usage (session_id, created_at desc);
create index if not exists ai_usage_client_time_idx on public.ai_usage (client_hash, created_at desc);
create index if not exists ai_usage_created_idx on public.ai_usage (created_at desc);
