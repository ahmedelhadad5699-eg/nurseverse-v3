-- NurseVerse V3 — forum social layer (Phase 19, community audit P0).
--
-- NOT APPLIED by writing this file. Ahmed applies db/schema-v5.4 first,
-- then this file, in the Supabase SQL editor when ready. Until then the
-- app keeps reactions/follows/shares/stories local and says so
-- (src/community/remote.ts fails honestly as 'backend-unavailable').
--
-- Tables match the client calls exactly:
--   forum_reactions (post_id, user_id, kind)   upsert on (post_id,user_id)
--   forum_follows   (follower_id, followed_id) insert/delete own
--   forum_shares    (post_id, shared_post_id, user_id)
--   forum_stories   24-hour tip stories (src/community/stories.ts)
-- Plus a moderation queue view over forum_reports for the owner path.
--
-- Safety rules, matching v5.4: RLS on every table, anon gets nothing,
-- learners write only rows belonging to auth.uid(), no self-follow,
-- reaction kinds constrained to the app list, stories expire in 24h
-- and are only readable while live and not hidden. Rate limiting is
-- enforced by a per-user insert cap trigger on stories/shares so a
-- scripted account cannot flood the forum before human moderation.
-- No seed users, posts, reactions or stories are inserted here.
--
-- Idempotent: safe to run more than once.

-- ---------------------------------------------------------- reactions
create table if not exists public.forum_reactions (
  post_id    uuid not null references public.forum_posts (id) on delete cascade,
  user_id    uuid not null references auth.users (id) on delete cascade,
  kind       text not null check (kind in ('like', 'love', 'insightful', 'support', 'celebrate')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create index if not exists forum_reactions_post_idx
  on public.forum_reactions (post_id, kind);

-- ------------------------------------------------------------- follows
create table if not exists public.forum_follows (
  follower_id uuid not null references auth.users (id) on delete cascade,
  followed_id uuid not null references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (follower_id, followed_id),
  check (follower_id <> followed_id)
);

create index if not exists forum_follows_followed_idx
  on public.forum_follows (followed_id);

-- -------------------------------------------------------------- shares
create table if not exists public.forum_shares (
  post_id        uuid not null references public.forum_posts (id) on delete cascade,
  shared_post_id uuid not null references public.forum_posts (id) on delete cascade,
  user_id        uuid not null references auth.users (id) on delete cascade,
  created_at     timestamptz not null default now(),
  primary key (post_id, shared_post_id, user_id),
  check (post_id <> shared_post_id)
);

-- ------------------------------------------------------ 24h tip stories
create table if not exists public.forum_stories (
  id         uuid primary key default gen_random_uuid(),
  author_id  uuid not null references auth.users (id) on delete cascade,
  text       text not null check (char_length(btrim(text)) between 1 and 280),
  topic      text check (topic is null or char_length(btrim(topic)) between 1 and 60),
  hidden     boolean not null default false,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '24 hours'),
  check (expires_at <= created_at + interval '24 hours')
);

create index if not exists forum_stories_live_idx
  on public.forum_stories (expires_at desc) where hidden = false;

-- ------------------------------------------------- simple rate limiting
-- Cap story creation at 10 per user per rolling hour and shares at
-- 30 per user per rolling hour. Human moderation still required;
-- this only stops scripted flooding before a moderator sees it.
create or replace function public.forum_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  recent_count integer;
  cap integer;
begin
  if tg_table_name = 'forum_stories' then
    cap := 10;
    select count(*) into recent_count from public.forum_stories
      where author_id = new.author_id and created_at > now() - interval '1 hour';
  elsif tg_table_name = 'forum_shares' then
    cap := 30;
    select count(*) into recent_count from public.forum_shares
      where user_id = new.user_id and created_at > now() - interval '1 hour';
  else
    return new;
  end if;
  if recent_count >= cap then
    raise exception 'rate limit exceeded for %', tg_table_name
      using errcode = 'P0001';
  end if;
  return new;
end;
$$;

drop trigger if exists forum_stories_rate_limit on public.forum_stories;
create trigger forum_stories_rate_limit
  before insert on public.forum_stories
  for each row execute function public.forum_rate_limit();

drop trigger if exists forum_shares_rate_limit on public.forum_shares;
create trigger forum_shares_rate_limit
  before insert on public.forum_shares
  for each row execute function public.forum_rate_limit();

-- ------------------------------------------------------------------ RLS
alter table public.forum_reactions enable row level security;
alter table public.forum_follows   enable row level security;
alter table public.forum_shares    enable row level security;
alter table public.forum_stories   enable row level security;

revoke all on public.forum_reactions, public.forum_follows,
  public.forum_shares, public.forum_stories from anon, authenticated;
grant select, insert, update, delete on public.forum_reactions to authenticated;
grant select, insert, delete on public.forum_follows to authenticated;
grant select, insert, delete on public.forum_shares to authenticated;
grant select, insert, update, delete on public.forum_stories to authenticated;

drop policy if exists forum_reactions_select on public.forum_reactions;
create policy forum_reactions_select on public.forum_reactions
  for select to authenticated using (true);
drop policy if exists forum_reactions_insert on public.forum_reactions;
create policy forum_reactions_insert on public.forum_reactions
  for insert to authenticated with check (user_id = auth.uid());
drop policy if exists forum_reactions_update on public.forum_reactions;
create policy forum_reactions_update on public.forum_reactions
  for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists forum_reactions_delete on public.forum_reactions;
create policy forum_reactions_delete on public.forum_reactions
  for delete to authenticated using (user_id = auth.uid());

drop policy if exists forum_follows_select on public.forum_follows;
create policy forum_follows_select on public.forum_follows
  for select to authenticated using (true);
drop policy if exists forum_follows_insert on public.forum_follows;
create policy forum_follows_insert on public.forum_follows
  for insert to authenticated with check (follower_id = auth.uid());
drop policy if exists forum_follows_delete on public.forum_follows;
create policy forum_follows_delete on public.forum_follows
  for delete to authenticated using (follower_id = auth.uid());

drop policy if exists forum_shares_select on public.forum_shares;
create policy forum_shares_select on public.forum_shares
  for select to authenticated using (true);
drop policy if exists forum_shares_insert on public.forum_shares;
create policy forum_shares_insert on public.forum_shares
  for insert to authenticated with check (user_id = auth.uid());
drop policy if exists forum_shares_delete on public.forum_shares;
create policy forum_shares_delete on public.forum_shares
  for delete to authenticated using (user_id = auth.uid());

-- Stories: readable only while live and not hidden; authors manage
-- their own (hide/delete). Moderator hide uses the owner/service path.
drop policy if exists forum_stories_select on public.forum_stories;
create policy forum_stories_select on public.forum_stories
  for select to authenticated
  using (hidden = false and expires_at > now());
drop policy if exists forum_stories_insert on public.forum_stories;
create policy forum_stories_insert on public.forum_stories
  for insert to authenticated with check (author_id = auth.uid());
drop policy if exists forum_stories_update on public.forum_stories;
create policy forum_stories_update on public.forum_stories
  for update to authenticated
  using (author_id = auth.uid()) with check (author_id = auth.uid());
drop policy if exists forum_stories_delete on public.forum_stories;
create policy forum_stories_delete on public.forum_stories
  for delete to authenticated using (author_id = auth.uid());

-- ------------------------------------------- owner moderation queue
-- Read through the owner/service-role path only: no grant to
-- authenticated, so learners cannot read other people's reports.
create or replace view public.forum_moderation_queue
  with (security_invoker = true) as
select
  r.id as report_id,
  r.post_id,
  r.reporter_id,
  r.reason,
  r.status,
  r.created_at as reported_at,
  p.title as post_title,
  p.author_id as post_author_id,
  p.hidden as post_hidden
from public.forum_reports r
join public.forum_posts p on p.id = r.post_id
where r.status = 'open'
order by r.created_at asc;

revoke all on public.forum_moderation_queue from anon, authenticated;
