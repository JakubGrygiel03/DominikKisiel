-- Dominik Kisiel — post-meeting schema upgrade (2026-12)
-- Idempotent: safe to paste once into Supabase SQL Editor on an existing DB.
-- Adds columns / type changes that older production databases may still lack.

-- ─── site_settings ───────────────────────────────────────────────────────────
alter table public.site_settings
  add column if not exists section_order jsonb not null
  default '["hero","projekty","odsluch","koncerty","dyskografia","edukacja","epk","kontakt"]'::jsonb;

alter table public.site_settings
  add column if not exists youtube_video_url text not null default '';

alter table public.site_settings
  add column if not exists management_line_pl text not null default '';

alter table public.site_settings
  add column if not exists management_line_en text not null default '';

alter table public.site_settings
  add column if not exists contract_note_pl text not null default '';

alter table public.site_settings
  add column if not exists contract_note_en text not null default '';

-- ─── concerts ────────────────────────────────────────────────────────────────
alter table public.concerts
  add column if not exists event_url text not null default '';

-- Allow flexible labels like "2027-04" or "2024–2025" (was date in older DBs).
alter table public.concerts
  alter column event_date type text using event_date::text;

-- ─── albums ──────────────────────────────────────────────────────────────────
alter table public.albums
  add column if not exists is_vibrant_records boolean not null default false;
