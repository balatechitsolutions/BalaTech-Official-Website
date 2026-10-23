-- BalaTech IT Solutions admin CMS schema.
-- This is idempotent and can be applied to the dedicated BalaTech Supabase project.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);
create table if not exists public.site_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) between 2 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  summary text not null check (char_length(trim(summary)) between 5 and 240),
  description text not null default '',
  tech_stack text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft','published')),
  featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.site_services (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) between 2 and 100),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  summary text not null check (char_length(trim(summary)) between 5 and 240),
  description text not null default '',
  icon text not null default '✦',
  status text not null default 'draft' check (status in ('draft','published')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists site_projects_status_order_idx on public.site_projects(status,sort_order);
create index if not exists site_services_status_order_idx on public.site_services(status,sort_order);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at=now(); return new; end;
$$;
drop trigger if exists site_projects_set_updated_at on public.site_projects;
create trigger site_projects_set_updated_at before update on public.site_projects for each row execute function public.set_updated_at();
drop trigger if exists site_services_set_updated_at on public.site_services;
create trigger site_services_set_updated_at before update on public.site_services for each row execute function public.set_updated_at();

alter table public.admin_users enable row level security;
alter table public.site_projects enable row level security;
alter table public.site_services enable row level security;

drop policy if exists "Admins can read their own admin record" on public.admin_users;
create policy "Admins can read their own admin record" on public.admin_users for select to authenticated using (user_id=(select auth.uid()));

drop policy if exists "Published projects are publicly readable" on public.site_projects;
create policy "Published projects are publicly readable" on public.site_projects for select to anon,authenticated using (status='published');
drop policy if exists "Admins can read all projects" on public.site_projects;
create policy "Admins can read all projects" on public.site_projects for select to authenticated using (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid())));
drop policy if exists "Admins can insert projects" on public.site_projects;
create policy "Admins can insert projects" on public.site_projects for insert to authenticated with check (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid())));
drop policy if exists "Admins can update projects" on public.site_projects;
create policy "Admins can update projects" on public.site_projects for update to authenticated using (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid()))) with check (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid())));
drop policy if exists "Admins can delete projects" on public.site_projects;
create policy "Admins can delete projects" on public.site_projects for delete to authenticated using (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid())));

drop policy if exists "Published services are publicly readable" on public.site_services;
create policy "Published services are publicly readable" on public.site_services for select to anon,authenticated using (status='published');
drop policy if exists "Admins can read all services" on public.site_services;
create policy "Admins can read all services" on public.site_services for select to authenticated using (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid())));
drop policy if exists "Admins can insert services" on public.site_services;
create policy "Admins can insert services" on public.site_services for insert to authenticated with check (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid())));
drop policy if exists "Admins can update services" on public.site_services;
create policy "Admins can update services" on public.site_services for update to authenticated using (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid()))) with check (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid())));
drop policy if exists "Admins can delete services" on public.site_services;
create policy "Admins can delete services" on public.site_services for delete to authenticated using (exists(select 1 from public.admin_users au where au.user_id=(select auth.uid())));

grant select on public.admin_users to authenticated;
grant select,insert,update,delete on public.site_projects to authenticated;
grant select on public.site_projects to anon;
grant select,insert,update,delete on public.site_services to authenticated;
grant select on public.site_services to anon;

insert into public.site_projects(title,slug,summary,description,tech_stack,status,featured,sort_order) values
('Bala Fashion Rayachoty','bala-fashion-rayachoty','A local fashion marketplace experience with product browsing, vendor workflows and order management.','A multi-vendor clothing marketplace designed around local shopping and vendor operations. Detailed case study content should be reviewed before publication.','{"Flutter","Django REST Framework","PostgreSQL","Cloudinary"}','published',true,10),
('Hospital Website Experience','hospital-website-experience','A clear, mobile-friendly web presence concept for hospital information, services and appointment enquiries.','Hospital and clinic website experience with service information, doctor profiles and enquiry pathways.','{"Next.js","React","Web3Forms"}','published',false,20),
('Business Management Tools','business-management-tools','Practical dashboards and workflow tools designed to simplify day-to-day business operations.','Business software concepts including dashboards, inventory workflows and operations tooling.','{"React","Django","PostgreSQL"}','published',false,30)
on conflict(slug) do nothing;

insert into public.site_services(title,slug,summary,description,icon,status,sort_order) values
('Website Design & Development','website-design-development','Business websites, landing pages, responsive UI, accessibility, performance and SEO foundations.','Fast, responsive websites that make your business credible and help customers take action.','✳','published',10),
('E-commerce Solutions','e-commerce-solutions','Online stores, catalog management, checkout flows, order management and seller tools.','Online storefronts, product catalogs, order workflows, and practical retail tools.','▧','published',20),
('Custom Business Software','custom-business-software','Admin dashboards, inventory tools, workflow automation and internal business systems.','Purpose-built dashboards and business applications for everyday operations.','⌘','published',30),
('Web Applications & APIs','web-applications-apis','Full-stack applications, REST APIs, integrations and secure user experiences.','Maintainable applications and integrations shaped around your workflows.','↗','published',40),
('Hospital & Service Websites','hospital-service-websites','Hospital and clinic websites, service listings, team profiles and enquiry pathways.','Clear service pages, team profiles, enquiries, and appointment-ready experiences.','▤','published',50),
('Maintenance & Support','maintenance-support','Bug fixes, feature improvements, deployment assistance and ongoing technical support.','Ongoing improvements, issue resolution, and deployment support.','◈','published',60)
on conflict(slug) do nothing;
