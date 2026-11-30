-- Pusula Tente ilk kurulum.
-- Supabase SQL Editor'de bir kez çalıştırın.
-- Authentication bölümünden yeni kaydı kapatın ve yöneticiyi elle ekleyin.

create extension if not exists pgcrypto;

create table if not exists public.site_settings (
  id int primary key default 1,
  company_name text not null default 'Pusula Tente',
  tagline text not null default 'Antalya tente ve gölgelendirme',
  phone text not null default '',
  whatsapp text not null default '',
  email text not null default '',
  address text not null default '',
  city text not null default '',
  hours text not null default '',
  about text not null default '',
  logo_url text not null default '',
  hero_title text not null default 'Antalya’da mekânınıza göre tente',
  hero_text text not null default 'Muratpaşa’daki atölyemizden keşif, imalat ve montaj. Hangi tente sistemini kuracağımıza yerinde birlikte karar veririz.',
  hero_image_url text not null default '',
  seo_title text not null default 'Antalya Tente | Pusula Tente',
  seo_description text not null default 'Antalya’da ölçüye göre tente, branda ve gölgelendirme. Keşif, imalat ve montaj Muratpaşa’dan yapılır.',
  instagram text not null default '',
  facebook text not null default '',
  maps_url text not null default '',
  updated_at timestamptz not null default now(),
  constraint site_settings_singleton check (id = 1)
);

insert into public.site_settings (id, phone, whatsapp, address, city, maps_url)
values (
  1,
  '0537 477 89 33',
  '0537 477 89 33',
  'Kızılarık, Köroğlu Blv. Çil Apt No.53/A',
  '07100 Muratpaşa/Antalya',
  'https://maps.google.com/?cid=2794640564828016704'
)
on conflict (id) do nothing;

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content text not null default '',
  cover_url text not null default '',
  seo_title text not null default '',
  seo_description text not null default '',
  sort_order int not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.service_images (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.services (id) on delete cascade,
  url text not null,
  alt text not null default '',
  sort_order int not null default 0
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content text not null default '',
  cover_url text not null default '',
  location text not null default '',
  year text not null default '',
  seo_title text not null default '',
  seo_description text not null default '',
  sort_order int not null default 0,
  published boolean not null default false,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  url text not null,
  alt text not null default '',
  sort_order int not null default 0
);

create table if not exists public.client_references (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text not null default '',
  note text not null default '',
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.slides (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  alt text not null default '',
  title text not null default '',
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists services_published_sort_idx on public.services (published, sort_order);
create index if not exists projects_published_sort_idx on public.projects (published, sort_order);
create index if not exists references_published_sort_idx on public.client_references (published, sort_order);
create index if not exists slides_published_sort_idx on public.slides (published, sort_order);

alter table public.site_settings enable row level security;
alter table public.services enable row level security;
alter table public.service_images enable row level security;
alter table public.projects enable row level security;
alter table public.project_images enable row level security;
alter table public.client_references enable row level security;
alter table public.slides enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.site_settings, public.services, public.service_images, public.projects, public.project_images, public.client_references, public.slides to anon;
grant select, insert, update, delete on public.site_settings, public.services, public.service_images, public.projects, public.project_images, public.client_references, public.slides to authenticated;

drop policy if exists "read settings" on public.site_settings;
drop policy if exists "insert settings" on public.site_settings;
drop policy if exists "update settings" on public.site_settings;
create policy "read settings" on public.site_settings for select using (true);
create policy "insert settings" on public.site_settings for insert to authenticated with check (id = 1);
create policy "update settings" on public.site_settings for update to authenticated using (true) with check (true);

drop policy if exists "read services" on public.services;
drop policy if exists "insert services" on public.services;
drop policy if exists "update services" on public.services;
drop policy if exists "delete services" on public.services;
create policy "read services" on public.services for select using (published = true or auth.role() = 'authenticated');
create policy "insert services" on public.services for insert to authenticated with check (true);
create policy "update services" on public.services for update to authenticated using (true) with check (true);
create policy "delete services" on public.services for delete to authenticated using (true);

drop policy if exists "read service images" on public.service_images;
drop policy if exists "insert service images" on public.service_images;
drop policy if exists "update service images" on public.service_images;
drop policy if exists "delete service images" on public.service_images;
create policy "read service images" on public.service_images for select using (
  auth.role() = 'authenticated'
  or exists (
    select 1 from public.services s
    where s.id = service_id and s.published = true
  )
);
create policy "insert service images" on public.service_images for insert to authenticated with check (true);
create policy "update service images" on public.service_images for update to authenticated using (true) with check (true);
create policy "delete service images" on public.service_images for delete to authenticated using (true);

drop policy if exists "read projects" on public.projects;
drop policy if exists "insert projects" on public.projects;
drop policy if exists "update projects" on public.projects;
drop policy if exists "delete projects" on public.projects;
create policy "read projects" on public.projects for select using (published = true or auth.role() = 'authenticated');
create policy "insert projects" on public.projects for insert to authenticated with check (true);
create policy "update projects" on public.projects for update to authenticated using (true) with check (true);
create policy "delete projects" on public.projects for delete to authenticated using (true);

drop policy if exists "read project images" on public.project_images;
drop policy if exists "insert project images" on public.project_images;
drop policy if exists "update project images" on public.project_images;
drop policy if exists "delete project images" on public.project_images;
create policy "read project images" on public.project_images for select using (
  auth.role() = 'authenticated'
  or exists (
    select 1 from public.projects p
    where p.id = project_id and p.published = true
  )
);
create policy "insert project images" on public.project_images for insert to authenticated with check (true);
create policy "update project images" on public.project_images for update to authenticated using (true) with check (true);
create policy "delete project images" on public.project_images for delete to authenticated using (true);

drop policy if exists "read references" on public.client_references;
drop policy if exists "insert references" on public.client_references;
drop policy if exists "update references" on public.client_references;
drop policy if exists "delete references" on public.client_references;
create policy "read references" on public.client_references for select using (published = true or auth.role() = 'authenticated');
create policy "insert references" on public.client_references for insert to authenticated with check (true);
create policy "update references" on public.client_references for update to authenticated using (true) with check (true);
create policy "delete references" on public.client_references for delete to authenticated using (true);

drop policy if exists "read slides" on public.slides;
drop policy if exists "insert slides" on public.slides;
drop policy if exists "update slides" on public.slides;
drop policy if exists "delete slides" on public.slides;
create policy "read slides" on public.slides for select using (published = true or auth.role() = 'authenticated');
create policy "insert slides" on public.slides for insert to authenticated with check (true);
create policy "update slides" on public.slides for update to authenticated using (true) with check (true);
create policy "delete slides" on public.slides for delete to authenticated using (true);

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "read media" on storage.objects;
drop policy if exists "insert media" on storage.objects;
drop policy if exists "update media" on storage.objects;
drop policy if exists "delete media" on storage.objects;
create policy "read media" on storage.objects for select using (bucket_id = 'media');
create policy "insert media" on storage.objects for insert to authenticated with check (bucket_id = 'media');
create policy "update media" on storage.objects for update to authenticated using (bucket_id = 'media') with check (bucket_id = 'media');
create policy "delete media" on storage.objects for delete to authenticated using (bucket_id = 'media');
