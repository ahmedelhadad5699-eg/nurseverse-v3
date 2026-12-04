-- NurseVerse V3 — database schema (Supabase / Postgres).
--
-- Privacy rules baked into this file:
--   * Row Level Security is ON for every table. There is no public read.
--   * `anon` keeps no table privileges at all: a request without a signed-in
--     user cannot even attempt a query.
--   * `authenticated` can only touch rows whose user_id is auth.uid().
--   * No table stores another user's private data, and there is no admin or
--     reporting table that the app can read.
--
-- Run this once in the Supabase SQL editor. It is idempotent.

-- ---------------------------------------------------------------- profiles
create table if not exists public.profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  display_name  text not null default '',
  email         text,
  role          text,
  country       text,
  provider      text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- --------------------------------------------------------- lesson progress
-- One row per user and lesson. Mirrors what the app already keeps on the
-- device, so a user can move to a new phone and keep their progress.
create table if not exists public.lesson_progress (
  user_id       uuid not null references auth.users (id) on delete cascade,
  lesson_id     text not null,
  completed_at  timestamptz,
  seconds_spent integer not null default 0,
  updated_at    timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

-- ----------------------------------------------------------- quiz attempts
create table if not exists public.quiz_attempts (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  quiz_id     text not null,
  score       integer not null check (score >= 0),
  total       integer not null check (total > 0),
  answers     jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now(),
  check (score <= total)
);

create index if not exists quiz_attempts_user_idx
  on public.quiz_attempts (user_id, created_at desc);

-- One row per attempt, so a device can push the same attempt again without
-- duplicating it: the app upserts on this key.
create unique index if not exists quiz_attempts_unique_attempt
  on public.quiz_attempts (user_id, quiz_id, created_at);

-- ------------------------------------------------------------ review queue
-- Smart Review: one row per question the learner has missed, with its own
-- spaced-repetition schedule (src/agents/reviewQueue.ts). Owner-only.
create table if not exists public.review_items (
  user_id       uuid not null references auth.users (id) on delete cascade,
  question_id   text not null,
  set_id        text not null,
  misses        integer not null default 0 check (misses >= 0),
  streak        integer not null default 0 check (streak >= 0),
  due_day       date not null,
  last_seen_day date not null,
  updated_at    timestamptz not null default now(),
  primary key (user_id, question_id)
);

create index if not exists review_items_due_idx
  on public.review_items (user_id, due_day);

-- ------------------------------------------------------------ activity days
-- Streaks and study time, one row per user per day.
create table if not exists public.activity_days (
  user_id  uuid not null references auth.users (id) on delete cascade,
  day      date not null,
  lessons  integer not null default 0,
  minutes  integer not null default 0,
  primary key (user_id, day)
);

-- ----------------------------------------------------------- user settings
create table if not exists public.user_settings (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  language    text not null default 'en' check (language in ('en', 'ar')),
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------- content (remote)
-- The app ships all 751 lessons in the bundle so it works offline. These two
-- tables exist so content can be corrected between releases without shipping
-- an APK. They are world-readable *by signed-in users only* (see policies) and
-- writable by nobody through the API: content is loaded by the owner with the
-- service role, never from the app.
create table if not exists public.content_versions (
  id          text primary key,
  published_at timestamptz not null default now(),
  notes       text
);

create table if not exists public.content_lessons (
  version_id  text not null references public.content_versions (id) on delete cascade,
  lesson_id   text not null,
  payload     jsonb not null,
  primary key (version_id, lesson_id)
);

-- ------------------------------------------------------------------ RLS
alter table public.profiles        enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.quiz_attempts   enable row level security;
alter table public.activity_days   enable row level security;
alter table public.user_settings   enable row level security;
alter table public.review_items    enable row level security;
alter table public.content_versions enable row level security;
alter table public.content_lessons  enable row level security;

-- No anonymous access of any kind.
revoke all on public.profiles, public.lesson_progress, public.quiz_attempts,
  public.activity_days, public.user_settings, public.review_items,
  public.content_versions, public.content_lessons from anon;

grant select, insert, update, delete on public.profiles, public.lesson_progress,
  public.quiz_attempts, public.activity_days, public.user_settings, public.review_items
  to authenticated;
grant select on public.content_versions, public.content_lessons to authenticated;

-- profiles: a user sees and edits only their own row.
drop policy if exists profiles_own on public.profiles;
create policy profiles_own on public.profiles
  for all to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

-- lesson_progress / quiz_attempts / activity_days / user_settings: same rule.
drop policy if exists lesson_progress_own on public.lesson_progress;
create policy lesson_progress_own on public.lesson_progress
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists quiz_attempts_own on public.quiz_attempts;
create policy quiz_attempts_own on public.quiz_attempts
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists review_items_own on public.review_items;
create policy review_items_own on public.review_items
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists activity_days_own on public.activity_days;
create policy activity_days_own on public.activity_days
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists user_settings_own on public.user_settings;
create policy user_settings_own on public.user_settings
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- content: readable by signed-in users, writable by nobody via the API.
drop policy if exists content_versions_read on public.content_versions;
create policy content_versions_read on public.content_versions
  for select to authenticated using (true);

drop policy if exists content_lessons_read on public.content_lessons;
create policy content_lessons_read on public.content_lessons
  for select to authenticated using (true);

-- ------------------------------------------------------- profile bootstrap
-- When someone signs in with Google or Facebook for the first time, create
-- their profile row from the identity the provider returned. Runs as the
-- definer so the app never needs write access it does not have.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, email, provider)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''),
    new.email,
    coalesce(new.raw_app_meta_data ->> 'provider', 'email')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
