-- NurseVerse Community complete v5.7 (owner 2026-12-18)
alter table public.forum_posts add column if not exists image_url text;
alter table public.forum_posts add column if not exists video_url text;
alter table public.forum_posts add column if not exists feeling text;
alter table public.forum_posts add column if not exists tags text[] not null default '{}';
alter table public.forum_replies add column if not exists parent_id uuid references public.forum_replies(id) on delete cascade;
alter table public.forum_stories add column if not exists image_url text;
alter table public.forum_stories add column if not exists video_url text;

create table if not exists public.forum_saves(post_id uuid references public.forum_posts(id) on delete cascade,user_id uuid not null default auth.uid(),created_at timestamptz not null default now(),primary key(post_id,user_id));
create table if not exists public.community_notifications(id uuid primary key default gen_random_uuid(),user_id uuid not null,actor_id uuid,kind text not null,post_id uuid references public.forum_posts(id) on delete cascade,body text not null default '',read_at timestamptz,created_at timestamptz not null default now());
create table if not exists public.community_conversations(id uuid primary key default gen_random_uuid(),user_a uuid not null,user_b uuid not null,created_at timestamptz not null default now(),unique(user_a,user_b),check(user_a<user_b));
create table if not exists public.community_messages(id uuid primary key default gen_random_uuid(),conversation_id uuid not null references public.community_conversations(id) on delete cascade,sender_id uuid not null default auth.uid(),body text not null check(char_length(body) between 1 and 2000),read_at timestamptz,created_at timestamptz not null default now());
create table if not exists public.community_pages(id uuid primary key default gen_random_uuid(),owner_id uuid not null default auth.uid(),name text not null check(char_length(name) between 2 and 80),about text not null default '',created_at timestamptz not null default now());
create table if not exists public.community_page_follows(page_id uuid references public.community_pages(id) on delete cascade,user_id uuid not null default auth.uid(),created_at timestamptz not null default now(),primary key(page_id,user_id));
create table if not exists public.community_events(id uuid primary key default gen_random_uuid(),owner_id uuid not null default auth.uid(),title text not null,about text not null default '',starts_at timestamptz not null,kind text not null default 'event' check(kind in ('event','live_qa')),created_at timestamptz not null default now());
create table if not exists public.community_event_rsvps(event_id uuid references public.community_events(id) on delete cascade,user_id uuid not null default auth.uid(),status text not null default 'going' check(status in ('going','interested')),created_at timestamptz not null default now(),primary key(event_id,user_id));
create table if not exists public.marketplace_listings(id uuid primary key default gen_random_uuid(),seller_id uuid not null default auth.uid(),title text not null,about text not null default '',price numeric(12,2) not null default 0 check(price>=0),currency text not null default 'EGP',image_url text,status text not null default 'active' check(status in ('active','sold','hidden')),created_at timestamptz not null default now());

alter table public.forum_saves enable row level security;
alter table public.community_notifications enable row level security;
alter table public.community_conversations enable row level security;
alter table public.community_messages enable row level security;
alter table public.community_pages enable row level security;
alter table public.community_page_follows enable row level security;
alter table public.community_events enable row level security;
alter table public.community_event_rsvps enable row level security;
alter table public.marketplace_listings enable row level security;

do $$ declare t text; begin
 foreach t in array array['forum_saves','community_notifications','community_conversations','community_messages','community_pages','community_page_follows','community_events','community_event_rsvps','marketplace_listings'] loop
  execute format('revoke all on public.%I from anon',t);
  execute format('grant select,insert,update,delete on public.%I to authenticated',t);
 end loop;
end $$;

drop policy if exists saves_own on public.forum_saves; create policy saves_own on public.forum_saves for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
drop policy if exists notif_own on public.community_notifications; create policy notif_own on public.community_notifications for all to authenticated using(user_id=auth.uid() or actor_id=auth.uid()) with check(actor_id=auth.uid());
drop policy if exists conv_member on public.community_conversations; create policy conv_member on public.community_conversations for all to authenticated using(auth.uid() in (user_a,user_b)) with check(auth.uid() in (user_a,user_b));
drop policy if exists msg_member on public.community_messages; create policy msg_member on public.community_messages for all to authenticated using(exists(select 1 from public.community_conversations c where c.id=conversation_id and auth.uid() in(c.user_a,c.user_b))) with check(sender_id=auth.uid() and exists(select 1 from public.community_conversations c where c.id=conversation_id and auth.uid() in(c.user_a,c.user_b)));
drop policy if exists pages_read on public.community_pages; create policy pages_read on public.community_pages for select to authenticated using(true);
drop policy if exists pages_write on public.community_pages; create policy pages_write on public.community_pages for insert to authenticated with check(owner_id=auth.uid());
drop policy if exists pages_update on public.community_pages; create policy pages_update on public.community_pages for update to authenticated using(owner_id=auth.uid()) with check(owner_id=auth.uid());
drop policy if exists pages_delete on public.community_pages; create policy pages_delete on public.community_pages for delete to authenticated using(owner_id=auth.uid());
drop policy if exists page_follows_own on public.community_page_follows; create policy page_follows_own on public.community_page_follows for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
drop policy if exists events_read on public.community_events; create policy events_read on public.community_events for select to authenticated using(true);
drop policy if exists events_write on public.community_events; create policy events_write on public.community_events for insert to authenticated with check(owner_id=auth.uid());
drop policy if exists events_update on public.community_events; create policy events_update on public.community_events for update to authenticated using(owner_id=auth.uid()) with check(owner_id=auth.uid());
drop policy if exists events_delete on public.community_events; create policy events_delete on public.community_events for delete to authenticated using(owner_id=auth.uid());
drop policy if exists rsvp_own on public.community_event_rsvps; create policy rsvp_own on public.community_event_rsvps for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
drop policy if exists listings_read on public.marketplace_listings; create policy listings_read on public.marketplace_listings for select to authenticated using(status='active' or seller_id=auth.uid());
drop policy if exists listings_write on public.marketplace_listings; create policy listings_write on public.marketplace_listings for insert to authenticated with check(seller_id=auth.uid());
drop policy if exists listings_update on public.marketplace_listings; create policy listings_update on public.marketplace_listings for update to authenticated using(seller_id=auth.uid()) with check(seller_id=auth.uid());
drop policy if exists listings_delete on public.marketplace_listings; create policy listings_delete on public.marketplace_listings for delete to authenticated using(seller_id=auth.uid());

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('community-media','community-media',true,52428800,array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm','video/quicktime']) on conflict(id) do update set public=true,file_size_limit=52428800,allowed_mime_types=excluded.allowed_mime_types;
drop policy if exists community_media_read on storage.objects; create policy community_media_read on storage.objects for select to public using(bucket_id='community-media');
drop policy if exists community_media_insert on storage.objects; create policy community_media_insert on storage.objects for insert to authenticated with check(bucket_id='community-media' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists community_media_update on storage.objects; create policy community_media_update on storage.objects for update to authenticated using(bucket_id='community-media' and (storage.foldername(name))[1]=auth.uid()::text) with check(bucket_id='community-media' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists community_media_delete on storage.objects; create policy community_media_delete on storage.objects for delete to authenticated using(bucket_id='community-media' and (storage.foldername(name))[1]=auth.uid()::text);
select (select count(*) from information_schema.tables where table_schema='public' and table_name in ('forum_saves','community_notifications','community_conversations','community_messages','community_pages','community_events','marketplace_listings')) as new_tables,(select count(*) from storage.buckets where id='community-media') as bucket;
