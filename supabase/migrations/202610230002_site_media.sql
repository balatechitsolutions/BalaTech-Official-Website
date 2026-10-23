-- Cloudinary-backed media library for the BalaTech website.
create table if not exists public.site_media (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) between 2 and 140),
  slot text not null unique check (slot ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  category text not null default 'general' check (category in ('hero','welcome','poster','service','project','icon','general')),
  image_url text not null,
  cloudinary_public_id text not null,
  alt_text text not null default '',
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists site_media_category_active_order_idx on public.site_media(category,is_active,sort_order);
drop trigger if exists site_media_set_updated_at on public.site_media;
create trigger site_media_set_updated_at before update on public.site_media for each row execute function public.set_updated_at();
alter table public.site_media enable row level security;
drop policy if exists "Active site media is publicly readable" on public.site_media;
create policy "Active site media is publicly readable" on public.site_media for select to anon,authenticated using (is_active=true);
drop policy if exists "Admins can read all site media" on public.site_media;
create policy "Admins can read all site media" on public.site_media for select to authenticated using (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid())));
drop policy if exists "Admins can insert site media" on public.site_media;
create policy "Admins can insert site media" on public.site_media for insert to authenticated with check (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid())));
drop policy if exists "Admins can update site media" on public.site_media;
create policy "Admins can update site media" on public.site_media for update to authenticated using (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid()))) with check (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid())));
drop policy if exists "Admins can delete site media" on public.site_media;
create policy "Admins can delete site media" on public.site_media for delete to authenticated using (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid())));
grant select on public.site_media to anon;
grant select,insert,update,delete on public.site_media to authenticated;
