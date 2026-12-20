-- NurseVerse Store v90: real marketplace orders/wishlist (apply in Supabase).
alter table public.marketplace_listings add column if not exists category text not null default 'Medical Supplies';
alter table public.marketplace_listings add column if not exists stock integer not null default 1 check(stock>=0);
create table if not exists public.store_wishlist(user_id uuid not null default auth.uid(),listing_id uuid not null references public.marketplace_listings(id) on delete cascade,created_at timestamptz not null default now(),primary key(user_id,listing_id));
create table if not exists public.store_orders(id uuid primary key default gen_random_uuid(),buyer_id uuid not null default auth.uid(),status text not null default 'awaiting_seller_confirmation' check(status in ('awaiting_seller_confirmation','confirmed','cancelled','completed')),total numeric(12,2) not null default 0,currency text not null default 'EGP',payment_status text not null default 'not_taken',created_at timestamptz not null default now());
create table if not exists public.store_order_items(order_id uuid not null references public.store_orders(id) on delete cascade,listing_id uuid references public.marketplace_listings(id),title text not null,price numeric(12,2) not null,qty integer not null check(qty>0),primary key(order_id,title));
alter table public.store_wishlist enable row level security;
alter table public.store_orders enable row level security;
alter table public.store_order_items enable row level security;
drop policy if exists store_wishlist_own on public.store_wishlist;
create policy store_wishlist_own on public.store_wishlist for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
drop policy if exists store_orders_own on public.store_orders;
create policy store_orders_own on public.store_orders for all to authenticated using(buyer_id=auth.uid()) with check(buyer_id=auth.uid());
drop policy if exists store_order_items_own on public.store_order_items;
create policy store_order_items_own on public.store_order_items for all to authenticated using(exists(select 1 from public.store_orders o where o.id=order_id and o.buyer_id=auth.uid())) with check(exists(select 1 from public.store_orders o where o.id=order_id and o.buyer_id=auth.uid()));
