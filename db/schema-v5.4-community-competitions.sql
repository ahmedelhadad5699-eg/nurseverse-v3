-- NurseVerse V3 — community + university competitions backend (Phase 3).
--
-- NOT APPLIED by writing this file. Ahmed (or whoever holds the Supabase
-- dashboard) applies it in the SQL editor when ready to switch the
-- community/competitions backend on. Until then the app runs local-only
-- and says so: posts, group joins, reports, teams and scores stay on the
-- device (src/state/ForumContext.tsx, src/competitions/).
--
-- Privacy / safety rules baked in, matching db/schema.sql:
--   * Row Level Security is ON for every table; `anon` gets nothing.
--   * A learner can only write rows that belong to auth.uid().
--   * Forum posts/replies are readable by signed-in learners unless
--     hidden; only the author (or a moderator role, added later) can
--     hide/delete. Reports are insert-own and NOT readable by learners
--     (moderators read them through a service-role/owner path only).
--   * Length limits mirror the app (src/community/moderation.ts):
--     title <= 120, body <= 2000, reply <= 1000. Profanity/link-spam
--     checks stay in the app + a future moderation job; the database
--     enforces shape, ownership and visibility.
--   * Competition results are insert-own; the leaderboard is an
--     aggregate view over real recorded results only. No seed teams,
--     no seed scores, no invented universities are inserted here.
--   * Group slugs are the specialty track ids from the catalog
--     (src/data/specialties.ts); the app derives groups from the
--     catalog, this table only anchors foreign keys.
--
-- Idempotent: safe to run more than once.

-- ------------------------------------------------------- community groups
create table if not exists public.community_groups (
  slug        text primary key,               -- specialty track id, e.g. 'icu'
  name        text not null,
  name_ar     text not null default '',
  created_at  timestamptz not null default now()
);

create table if not exists public.community_group_members (
  group_slug  text not null references public.community_groups (slug) on delete cascade,
  user_id     uuid not null references auth.users (id) on delete cascade,
  joined_at   timestamptz not null default now(),
  primary key (group_slug, user_id)
);

-- ------------------------------------------------------------- forum posts
create table if not exists public.forum_posts (
  id          uuid primary key default gen_random_uuid(),
  author_id   uuid not null references auth.users (id) on delete cascade,
  group_slug  text references public.community_groups (slug) on delete set null,
  title       text not null check (char_length(btrim(title)) between 1 and 120),
  body        text not null check (char_length(btrim(body)) between 1 and 2000),
  hidden      boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists forum_posts_group_idx
  on public.forum_posts (group_slug, created_at desc);
create index if not exists forum_posts_author_idx
  on public.forum_posts (author_id, created_at desc);

create table if not exists public.forum_replies (
  id          uuid primary key default gen_random_uuid(),
  post_id     uuid not null references public.forum_posts (id) on delete cascade,
  author_id   uuid not null references auth.users (id) on delete cascade,
  body        text not null check (char_length(btrim(body)) between 1 and 1000),
  hidden      boolean not null default false,
  created_at  timestamptz not null default now()
);

create index if not exists forum_replies_post_idx
  on public.forum_replies (post_id, created_at);

create table if not exists public.forum_likes (
  post_id     uuid not null references public.forum_posts (id) on delete cascade,
  user_id     uuid not null references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (post_id, user_id)
);

-- Reports: insert-own only. Learners cannot read reports (not even their
-- own list is exposed back through RLS select policies below), so report
-- contents cannot be used to harass or identify reporters.
create table if not exists public.forum_reports (
  id          uuid primary key default gen_random_uuid(),
  post_id     uuid not null references public.forum_posts (id) on delete cascade,
  reporter_id uuid not null references auth.users (id) on delete cascade,
  reason      text not null check (reason in (
                'Spam or advertising',
                'Abusive or harassing',
                'Unsafe clinical advice',
                'Personal information',
                'Other')),
  status      text not null default 'open' check (status in ('open', 'actioned', 'dismissed')),
  created_at  timestamptz not null default now(),
  unique (post_id, reporter_id)
);

-- ------------------------------------------------- university competitions
create table if not exists public.competition_teams (
  code          text primary key check (code ~ '^NV-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$'),
  name          text not null check (char_length(btrim(name)) between 2 and 60),
  university    text not null check (char_length(btrim(university)) between 2 and 80),
  created_by    uuid not null references auth.users (id) on delete cascade,
  created_at    timestamptz not null default now()
);

create table if not exists public.competition_members (
  team_code   text not null references public.competition_teams (code) on delete cascade,
  user_id     uuid not null references auth.users (id) on delete cascade,
  member_name text not null check (char_length(btrim(member_name)) between 2 and 60),
  joined_at   timestamptz not null default now(),
  primary key (team_code, user_id)
);

create table if not exists public.competition_results (
  id            uuid primary key default gen_random_uuid(),
  team_code     text not null references public.competition_teams (code) on delete cascade,
  user_id       uuid not null references auth.users (id) on delete cascade,
  correct       integer not null check (correct >= 0),
  total         integer not null check (total > 0),
  points        integer not null check (points >= 0),
  seconds_used  integer not null check (seconds_used >= 0),
  question_ids  text[] not null default '{}',
  finished_at   timestamptz not null default now(),
  check (correct <= total)
);

create index if not exists competition_results_team_idx
  on public.competition_results (team_code, finished_at desc);

-- Leaderboard over recorded results only. security_invoker so RLS on the
-- underlying tables still applies to the caller.
create or replace view public.competition_leaderboard
with (security_invoker = true) as
select
  t.code        as team_code,
  t.name        as team_name,
  t.university  as university,
  coalesce(sum(r.points), 0)::bigint as total_points,
  count(r.id)::bigint                as rounds,
  coalesce(max(round(100.0 * r.correct / r.total)), 0)::bigint as best_pct,
  max(r.finished_at)                 as last_played_at
from public.competition_teams t
join public.competition_results r on r.team_code = t.code
group by t.code, t.name, t.university;

-- --------------------------------------------------------------- RLS setup
alter table public.community_groups        enable row level security;
alter table public.community_group_members enable row level security;
alter table public.forum_posts             enable row level security;
alter table public.forum_replies           enable row level security;
alter table public.forum_likes             enable row level security;
alter table public.forum_reports           enable row level security;
alter table public.competition_teams       enable row level security;
alter table public.competition_members     enable row level security;
alter table public.competition_results     enable row level security;

revoke all on public.community_groups, public.community_group_members,
  public.forum_posts, public.forum_replies, public.forum_likes,
  public.forum_reports, public.competition_teams,
  public.competition_members, public.competition_results
  from anon;

grant select on public.community_groups to authenticated;
grant select, insert, delete on public.community_group_members to authenticated;
grant select, insert, update, delete on public.forum_posts to authenticated;
grant select, insert, update, delete on public.forum_replies to authenticated;
grant select, insert, delete on public.forum_likes to authenticated;
grant insert on public.forum_reports to authenticated;
grant select, insert on public.competition_teams to authenticated;
grant select, insert, delete on public.competition_members to authenticated;
grant select, insert on public.competition_results to authenticated;
grant select on public.competition_leaderboard to authenticated;

-- Groups are catalog anchors: readable by signed-in learners, writable
-- only by the owner/service role (no insert policy for authenticated).
drop policy if exists community_groups_select on public.community_groups;
create policy community_groups_select on public.community_groups
  for select to authenticated using (true);

drop policy if exists community_group_members_select on public.community_group_members;
create policy community_group_members_select on public.community_group_members
  for select to authenticated using (user_id = auth.uid());

drop policy if exists community_group_members_insert on public.community_group_members;
create policy community_group_members_insert on public.community_group_members
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists community_group_members_delete on public.community_group_members;
create policy community_group_members_delete on public.community_group_members
  for delete to authenticated using (user_id = auth.uid());

-- Posts: signed-in learners read non-hidden posts (authors also see
-- their own hidden ones); only the author writes/hides/deletes.
drop policy if exists forum_posts_select on public.forum_posts;
create policy forum_posts_select on public.forum_posts
  for select to authenticated
  using (hidden = false or author_id = auth.uid());

drop policy if exists forum_posts_insert on public.forum_posts;
create policy forum_posts_insert on public.forum_posts
  for insert to authenticated with check (author_id = auth.uid());

drop policy if exists forum_posts_update on public.forum_posts;
create policy forum_posts_update on public.forum_posts
  for update to authenticated
  using (author_id = auth.uid())
  with check (author_id = auth.uid());

drop policy if exists forum_posts_delete on public.forum_posts;
create policy forum_posts_delete on public.forum_posts
  for delete to authenticated using (author_id = auth.uid());

drop policy if exists forum_replies_select on public.forum_replies;
create policy forum_replies_select on public.forum_replies
  for select to authenticated
  using (
    (hidden = false or author_id = auth.uid())
    and exists (
      select 1 from public.forum_posts p
      where p.id = post_id and (p.hidden = false or p.author_id = auth.uid())
    )
  );

drop policy if exists forum_replies_insert on public.forum_replies;
create policy forum_replies_insert on public.forum_replies
  for insert to authenticated
  with check (
    author_id = auth.uid()
    and exists (select 1 from public.forum_posts p where p.id = post_id and p.hidden = false)
  );

drop policy if exists forum_replies_update on public.forum_replies;
create policy forum_replies_update on public.forum_replies
  for update to authenticated
  using (author_id = auth.uid())
  with check (author_id = auth.uid());

drop policy if exists forum_replies_delete on public.forum_replies;
create policy forum_replies_delete on public.forum_replies
  for delete to authenticated using (author_id = auth.uid());

drop policy if exists forum_likes_select on public.forum_likes;
create policy forum_likes_select on public.forum_likes
  for select to authenticated using (true);

drop policy if exists forum_likes_insert on public.forum_likes;
create policy forum_likes_insert on public.forum_likes
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists forum_likes_delete on public.forum_likes;
create policy forum_likes_delete on public.forum_likes
  for delete to authenticated using (user_id = auth.uid());

-- Reports: insert own, no select policy (moderators use service role).
drop policy if exists forum_reports_insert on public.forum_reports;
create policy forum_reports_insert on public.forum_reports
  for insert to authenticated with check (reporter_id = auth.uid());

-- Teams are discoverable by code for joining; only the creator inserts,
-- and team identity is immutable from the client (no update policy).
drop policy if exists competition_teams_select on public.competition_teams;
create policy competition_teams_select on public.competition_teams
  for select to authenticated using (true);

drop policy if exists competition_teams_insert on public.competition_teams;
create policy competition_teams_insert on public.competition_teams
  for insert to authenticated with check (created_by = auth.uid());

drop policy if exists competition_members_select on public.competition_members;
create policy competition_members_select on public.competition_members
  for select to authenticated using (user_id = auth.uid());

drop policy if exists competition_members_insert on public.competition_members;
create policy competition_members_insert on public.competition_members
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists competition_members_delete on public.competition_members;
create policy competition_members_delete on public.competition_members
  for delete to authenticated using (user_id = auth.uid());

-- Results: readable by signed-in learners (that is the leaderboard),
-- insertable only for yourself and only for a team you belong to.
drop policy if exists competition_results_select on public.competition_results;
create policy competition_results_select on public.competition_results
  for select to authenticated using (true);

drop policy if exists competition_results_insert on public.competition_results;
create policy competition_results_insert on public.competition_results
  for insert to authenticated
  with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.competition_members m
      where m.team_code = competition_results.team_code
        and m.user_id = auth.uid()
    )
  );

-- After applying: seed community_groups from the catalog track ids in
-- src/data/specialties.ts (owner/service role), e.g.
--   insert into public.community_groups (slug, name, name_ar) values
--     ('icu', 'Critical Care (ICU)', 'العناية المركزة')
--   on conflict (slug) do nothing;
-- No teams, posts or scores are seeded — those only ever come from
-- real learners.
