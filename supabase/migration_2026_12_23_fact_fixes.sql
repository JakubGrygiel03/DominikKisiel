-- Dominik Kisiel — poprawki faktów 23.12.2026
-- Wklej w Supabase SQL Editor. Zmienia tylko wskazane pola.
-- Nie nadpisuje pozostałej treści CMS.

-- 1. Projekt p-trio: nazwa i skład FABULI
update public.projects
set
  title_pl = 'FABULI (Bukowski Kisiel Wybrańczyk)',
  title_en = 'FABULI (Bukowski Kisiel Wybrańczyk)',
  lineup = 'Dominik Bukowski – wibrafon, Dominik Kisiel – fortepian, Patrycja Wybrańczyk – perkusja'
where id = 'p-trio';

-- 2. Koncert c-oliva-2027: 18:00, nazwa, bilety, wydarzenie; usuń tekst „wkrótce”
update public.concerts
set
  event_time = '18:00',
  project_name = 'Bukowski Kisiel Wybrańczyk – FABULI',
  details_pl = '',
  details_en = '',
  ticket_url = 'https://www.kupbilecik.pl/pl/event/219750/gdansk/bukowski-kisiel-wybranczyk-fabuli',
  event_url = 'https://kulturalnie.pomorze.pl/wydarzenia/bukowski-kisiel-wybranczyk-fabuli/'
where id = 'c-oliva-2027';

-- 3. Kalisz: 21.11.2025
update public.concerts
set event_date = '2025-11-21'
where id = 'c-kalisz-2025';

update public.albums
set
  description_pl = replace(description_pl, '22.11.2025', '21.11.2025'),
  description_en = replace(description_en, '22.11.2025', '21.11.2025')
where id = 'al-kalisz';

-- 4. Fryderyk 2025: właściwa kategoria (tylko podmiana frazy)
update public.site_settings
set
  bio_short_pl = replace(bio_short_pl, 'Jazzowy Album Roku', 'Fonograficzny Debiut Roku – Jazz'),
  bio_short_en = replace(bio_short_en, 'Jazz Album of the Year', 'Jazz Phonographic Debut of the Year'),
  bio_long_pl = replace(bio_long_pl, 'Jazzowy Album Roku', 'Fonograficzny Debiut Roku – Jazz'),
  bio_long_en = replace(bio_long_en, 'Jazz Album of the Year', 'Jazz Phonographic Debut of the Year'),
  awards = replace(
    replace(awards::text, 'Jazzowy Album Roku', 'Fonograficzny Debiut Roku – Jazz'),
    'Jazz Album of the Year',
    'Jazz Phonographic Debut of the Year'
  )::jsonb,
  updated_at = now()
where id = 1;

update public.albums
set
  description_pl = replace(description_pl, 'Jazzowy Album Roku', 'Fonograficzny Debiut Roku – Jazz'),
  description_en = replace(description_en, 'Jazz Album of the Year', 'Jazz Phonographic Debut of the Year')
where id = 'al-zero';

-- 5. Dyskografia: lata / wydawca + nowy album we współpracach
update public.albums set year = '2025' where id = 'al-pulse';
update public.albums set year = '2024' where id = 'al-zero';
update public.albums set year = '2023', label = 'Grigio Records' where id = 'al-late';
-- STOP zostaje 2021 — bez zmian.

insert into public.albums (
  id, title, year, label, category, ensemble,
  description_pl, description_en,
  cover_url, bandcamp_url, bandcamp_album_id, spotify_url,
  is_featured_hero, is_vibrant_records, sort_order
) values (
  'al-defragmentation',
  'Defragmentation of Mind',
  '2026',
  '',
  'wspolprace',
  'Szymon Zawodny Quintet',
  'Szymon Zawodny Quintet — Defragmentation of Mind.',
  'Szymon Zawodny Quintet — Defragmentation of Mind.',
  '', '', '', '',
  false, false, 13
)
on conflict (id) do update set
  title = excluded.title,
  year = excluded.year,
  label = excluded.label,
  category = excluded.category,
  ensemble = excluded.ensemble,
  description_pl = excluded.description_pl,
  description_en = excluded.description_en,
  cover_url = excluded.cover_url,
  bandcamp_url = excluded.bandcamp_url,
  bandcamp_album_id = excluded.bandcamp_album_id,
  spotify_url = excluded.spotify_url,
  is_featured_hero = excluded.is_featured_hero,
  is_vibrant_records = excluded.is_vibrant_records,
  sort_order = excluded.sort_order;

-- 6. Archiwum 2018-01-01 / 2019-01-01 zostaje w bazie; strona pokazuje sam rok.
