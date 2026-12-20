-- NurseVerse V3 — Community post types + real polls (v97).
--
-- NOT APPLIED by writing this file, and the app does NOT require it:
-- until Ahmed applies this in the Supabase SQL editor (after v5.4),
-- the client keeps working pre-migration — the post type travels as a
-- `type:<type>` tag in the existing forum_posts.tags column, an insert
-- that names post_type is retried without it, and poll options/votes
-- stay honestly on-device (src/community/remote.ts, postTypes.ts).
-- Applying this file upgrades that to first-class columns/tables with
-- no client change: createRemotePost already sends post_type and the
-- poll option rows, fetchPoll/votePoll already read/write these tables.
--
-- Safety rules, matching v5.4/v5.6: RLS on every table, anon gets
-- nothing, learners write only rows belonging to auth.uid(), poll
-- options are insertable only by the post's author, one vote per user
-- per poll (primary key), votes are readable by signed-in learners so
-- aggregate results are real counts — never invented numbers.
-- No seed posts, options or votes are inserted here.
--
-- Idempotent: safe to run more than once.

-- ---------------------------------------------------------- post type
alter table public.forum_posts
  add column if not exists post_type text not null default 'discussion';

-- Add the check separately so re-running never errors on an existing
-- column, and existing rows (all 'discussion' by the default) pass.
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'forum_posts_post_type_check'
      and conrelid = 'public.forum_posts'::regclass
  ) then
    alter table public.forum_posts
      add constraint forum_posts_post_type_check
      check (post_type in (
        'discussion', 'clinical_case', 'question',
        'poll', 'study', 'announcement'
      ));
  end if;
end $$;

create index if not exists forum_posts_post_type_idx
  on public.forum_posts (post_type, created_at desc);

-- -------------------------------------------------------- poll options
create table if not exists public.forum_poll_options (
  id        uuid primary key default gen_random_uuid(),
  post_id   uuid not null references public.forum_posts (id) on delete cascade,
  label     text not null check (char_length(btrim(label)) between 1 and 80),
  position  integer not null check (position between 0 and 5),
  created_at timestamptz not null default now(),
  unique (post_id, position)
);

create index if not exists forum_poll_options_post_idx
  on public.forum_poll_options (post_id, position);

-- ---------------------------------------------------------- poll votes
create table if not exists public.forum_poll_votes (
  post_id    uuid not null references public.forum_posts (id) on delete cascade,
  option_id  uuid not null references public.forum_poll_options (id) on delete cascade,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create index if not exists forum_poll_votes_option_idx
  on public.forum_poll_votes (option_id);

-- ------------------------------------------------------------------ RLS
alter table public.forum_poll_options enable row level security;
alter table public.forum_poll_votes   enable row level security;

revoke all on public.forum_poll_options, public.forum_poll_votes
  from anon, authenticated;
grant select, insert on public.forum_poll_options to authenticated;
grant select, insert, update, delete on public.forum_poll_votes to authenticated;

-- Options: every signed-in learner can read them; only the post's
-- author can create them (no editing someone else's poll). The check
-- is author-only on purpose: a poll post created pre-migration carries
-- post_type='discussion' with a type:poll tag, and its author must
-- still be able to sync its options after this file is applied.
drop policy if exists forum_poll_options_select on public.forum_poll_options;
create policy forum_poll_options_select on public.forum_poll_options
  for select to authenticated using (true);
drop policy if exists forum_poll_options_insert on public.forum_poll_options;
create policy forum_poll_options_insert on public.forum_poll_options
  for insert to authenticated
  with check (
    exists (
      select 1 from public.forum_posts p
      where p.id = post_id
        and p.author_id = auth.uid()
    )
  );

-- Votes: aggregates are visible to signed-in learners (real counts);
-- a learner can insert/change/remove only their own vote, and the
-- chosen option must belong to the poll being voted on.
drop policy if exists forum_poll_votes_select on public.forum_poll_votes;
create policy forum_poll_votes_select on public.forum_poll_votes
  for select to authenticated using (true);
drop policy if exists forum_poll_votes_insert on public.forum_poll_votes;
create policy forum_poll_votes_insert on public.forum_poll_votes
  for insert to authenticated
  with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.forum_poll_options o
      where o.id = option_id and o.post_id = post_id
    )
  );
drop policy if exists forum_poll_votes_update on public.forum_poll_votes;
create policy forum_poll_votes_update on public.forum_poll_votes
  for update to authenticated
  using (user_id = auth.uid())
  with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.forum_poll_options o
      where o.id = option_id and o.post_id = post_id
    )
  );
drop policy if exists forum_poll_votes_delete on public.forum_poll_votes;
create policy forum_poll_votes_delete on public.forum_poll_votes
  for delete to authenticated using (user_id = auth.uid());
