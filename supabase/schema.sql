-- Dominik Kisiel — CMS Schema (Supabase PostgreSQL + RLS + Storage)
-- Paste into Supabase SQL Editor.

create extension if not exists "pgcrypto";

-- ─── site_settings (singleton) ───────────────────────────────────────────────
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  hero_eyebrow_pl text not null default '',
  hero_eyebrow_en text not null default '',
  hero_title_pl text not null default '',
  hero_title_en text not null default '',
  hero_subtitle_pl text not null default '',
  hero_subtitle_en text not null default '',
  featured_release_label_pl text not null default '',
  featured_release_label_en text not null default '',
  featured_release_visible boolean not null default true,
  portrait_url text not null default '',
  portrait_caption_pl text not null default '',
  portrait_caption_en text not null default '',
  portrait_year text not null default '',
  philosophy_heading_pl text not null default '',
  philosophy_heading_en text not null default '',
  philosophy_p1_pl text not null default '',
  philosophy_p1_en text not null default '',
  philosophy_p2_pl text not null default '',
  philosophy_p2_en text not null default '',
  patronite_title_pl text not null default '',
  patronite_title_en text not null default '',
  patronite_description_pl text not null default '',
  patronite_description_en text not null default '',
  patronite_url text not null default '',
  bio_short_pl text not null default '',
  bio_short_en text not null default '',
  bio_long_pl text not null default '',
  bio_long_en text not null default '',
  stages_strip_pl text not null default '',
  stages_strip_en text not null default '',
  rider_items jsonb not null default '[]'::jsonb,
  rider_pdf_url text not null default '',
  press_photos_url text not null default '',
  press_photos_credit text not null default '',
  awards jsonb not null default '[]'::jsonb,
  media_mentions jsonb not null default '[]'::jsonb,
  press_quotes jsonb not null default '[]'::jsonb,
  booking_email text not null default '',
  management_line_pl text not null default '',
  management_line_en text not null default '',
  contract_note_pl text not null default '',
  contract_note_en text not null default '',
  city_country_pl text not null default '',
  city_country_en text not null default '',
  bandcamp_url text not null default '',
  spotify_url text not null default '',
  spotify_embed_url text not null default '',
  youtube_url text not null default '',
  youtube_video_url text not null default '',
  instagram_url text not null default '',
  facebook_url text not null default '',
  seo_title_pl text not null default '',
  seo_title_en text not null default '',
  seo_description_pl text not null default '',
  seo_description_en text not null default '',
  section_order jsonb not null default '["hero","projekty","odsluch","koncerty","dyskografia","edukacja","epk","kontakt"]'::jsonb,
  updated_at timestamptz not null default now()
);

-- Existing projects: run once if upgrading an older DB
-- alter table public.site_settings
--   add column if not exists section_order jsonb not null
--   default '["hero","projekty","odsluch","koncerty","dyskografia","edukacja","epk","kontakt"]'::jsonb;

-- ─── projects ────────────────────────────────────────────────────────────────
create table if not exists public.projects (
  id text primary key,
  tag text not null default '',
  title_pl text not null default '',
  title_en text not null default '',
  subtitle text not null default '',
  lineup text not null default '',
  description_pl text not null default '',
  description_en text not null default '',
  sort_order integer not null default 0,
  is_visible boolean not null default true
);

-- ─── concerts ────────────────────────────────────────────────────────────────
create table if not exists public.concerts (
  id text primary key,
  event_date text not null default '',
  event_time text not null default '',
  city text not null default '',
  venue text not null default '',
  project_name text not null default '',
  details_pl text not null default '',
  details_en text not null default '',
  ticket_url text not null default '',
  event_url text not null default '',
  kind text not null check (kind in ('upcoming', 'archive')) default 'upcoming',
  status text not null check (status in ('published', 'draft')) default 'published',
  sort_order integer not null default 0
);

-- Existing DBs: run once if upgrading
-- alter table public.concerts alter column event_date type text using event_date::text;
-- alter table public.concerts add column if not exists event_url text not null default '';
-- alter table public.site_settings add column if not exists management_line_pl text not null default '';
-- alter table public.site_settings add column if not exists management_line_en text not null default '';
-- alter table public.site_settings add column if not exists contract_note_pl text not null default '';
-- alter table public.site_settings add column if not exists contract_note_en text not null default '';

-- ─── albums ──────────────────────────────────────────────────────────────────
create table if not exists public.albums (
  id text primary key,
  title text not null default '',
  year text not null default '',
  label text not null default '',
  category text not null check (category in ('autorskie', 'wspolprace')) default 'autorskie',
  ensemble text not null default '',
  description_pl text not null default '',
  description_en text not null default '',
  cover_url text not null default '',
  bandcamp_url text not null default '',
  bandcamp_album_id text not null default '',
  spotify_url text not null default '',
  is_featured_hero boolean not null default false,
  is_vibrant_records boolean not null default false,
  sort_order integer not null default 0
);

-- Existing DBs: run once if upgrading
-- alter table public.site_settings add column if not exists youtube_video_url text not null default '';
-- alter table public.albums add column if not exists is_vibrant_records boolean not null default false;

-- ─── inquiries ───────────────────────────────────────────────────────────────
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  intent text not null check (intent in ('booking', 'workshops', 'media', 'collaboration')),
  sender_name text not null,
  sender_email text not null,
  project_name text not null default '',
  city_date text not null default '',
  message text not null,
  status text not null check (status in ('new', 'in_progress', 'closed')) default 'new',
  private_note text not null default ''
);

-- ─── newsletter_subscribers ──────────────────────────────────────────────────
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique,
  lang text not null default 'pl',
  source text not null default 'website'
);

create index if not exists concerts_kind_idx on public.concerts (kind, status);
create index if not exists albums_category_idx on public.albums (category);
create index if not exists inquiries_status_idx on public.inquiries (status);

-- ─── Grants (required on new Supabase projects) ──────────────────────────────
grant usage on schema public to anon, authenticated, service_role;
grant select on public.site_settings, public.projects, public.concerts, public.albums to anon, authenticated;
grant insert on public.inquiries, public.newsletter_subscribers to anon, authenticated;
grant select, insert, update, delete on public.site_settings, public.projects, public.concerts, public.albums, public.inquiries, public.newsletter_subscribers to authenticated, service_role;
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to anon, authenticated, service_role;

-- ─── RLS ─────────────────────────────────────────────────────────────────────
alter table public.site_settings enable row level security;
alter table public.projects enable row level security;
alter table public.concerts enable row level security;
alter table public.albums enable row level security;
alter table public.inquiries enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Public read
create policy "Public read site_settings" on public.site_settings for select using (true);
create policy "Public read projects" on public.projects for select using (true);
create policy "Public read published concerts" on public.concerts for select using (status = 'published' or auth.role() = 'authenticated');
create policy "Public read albums" on public.albums for select using (true);

-- Public insert inquiries & newsletter
create policy "Public insert inquiries" on public.inquiries for insert with check (true);
create policy "Public insert newsletter" on public.newsletter_subscribers for insert with check (true);

-- Admin full access
create policy "Admin all site_settings" on public.site_settings for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin all projects" on public.projects for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin all concerts" on public.concerts for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin all albums" on public.albums for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin all inquiries" on public.inquiries for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin all newsletter" on public.newsletter_subscribers for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- ─── Storage bucket media ────────────────────────────────────────────────────
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "Public read media" on storage.objects
  for select using (bucket_id = 'media');

create policy "Auth write media" on storage.objects
  for all using (bucket_id = 'media' and auth.role() = 'authenticated')
  with check (bucket_id = 'media' and auth.role() = 'authenticated');
