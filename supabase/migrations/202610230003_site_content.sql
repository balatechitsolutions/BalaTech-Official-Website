-- Editable About and Contact copy for the BalaTech CMS.
create table if not exists public.site_content (
  content_key text primary key check (content_key in ('about','contact')),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.site_content enable row level security;
drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content" on public.site_content for select to anon, authenticated using (true);
drop policy if exists "Admins can insert site content" on public.site_content;
create policy "Admins can insert site content" on public.site_content for insert to authenticated with check (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid())));
drop policy if exists "Admins can update site content" on public.site_content;
create policy "Admins can update site content" on public.site_content for update to authenticated using (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid()))) with check (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid())));
grant select on public.site_content to anon, authenticated;
grant insert,update on public.site_content to authenticated;
insert into public.site_content(content_key,content) values
('about','{"eyebrow":"ABOUT BALATECH","title":"Good technology starts with understanding people.","body":"BalaTech IT Solutions helps businesses establish a stronger digital presence through modern websites, e-commerce platforms, and tailored software solutions.","feature1_title":"Business-first thinking","feature1_body":"We start by understanding the real problem and the people who will use the solution.","feature2_title":"Clear, usable design","feature2_body":"We value accessible, responsive interfaces that feel straightforward on phones and desktops.","feature3_title":"Room to grow","feature3_body":"We aim for maintainable foundations so a useful first release can evolve over time."}'),
('contact','{"eyebrow":"CONTACT","title":"Let’s talk about what you want to build.","intro":"Tell us a little about your business and what you want to achieve. We’ll use that as a starting point for the conversation.","card_title":"Start with a conversation.","card_body":"Share your goals, essential features, expected timeline, and any requirements you already know.","email":"balatech1472@gmail.com","address":"Podalapalli, Rayachoty, Andhra Pradesh 516269, India","map_query":"Bala Tech IT Solutions, Podalapalli, Rayachoty, Andhra Pradesh 516269","contact_image_heading":"LET’S BUILD TOGETHER","contact_image_caption":"Every good project starts with a clear conversation.","services":"Business and company websites\nE-commerce and online stores\nHospital and clinic websites\nCustom software and web applications"}')
on conflict(content_key) do nothing;
