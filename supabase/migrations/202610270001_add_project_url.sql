alter table public.site_projects
  add column if not exists project_url text;

comment on column public.site_projects.project_url is
  'Optional public URL to the live project/demo, shown as an Open project link on published portfolio cards.';
