-- Dominik Kisiel — seed data (run after schema.sql)
-- Mirrors src/data/default-content.ts

insert into public.site_settings (
  id,
  hero_eyebrow_pl, hero_eyebrow_en,
  hero_title_pl, hero_title_en,
  hero_subtitle_pl, hero_subtitle_en,
  featured_release_label_pl, featured_release_label_en, featured_release_visible,
  portrait_url, portrait_caption_pl, portrait_caption_en, portrait_year,
  philosophy_heading_pl, philosophy_heading_en,
  philosophy_p1_pl, philosophy_p1_en,
  philosophy_p2_pl, philosophy_p2_en,
  patronite_title_pl, patronite_title_en,
  patronite_description_pl, patronite_description_en, patronite_url,
  bio_short_pl, bio_short_en, bio_long_pl, bio_long_en,
  stages_strip_pl, stages_strip_en,
  booking_email, management_line_pl, management_line_en, contract_note_pl, contract_note_en, city_country_pl, city_country_en,
  bandcamp_url, spotify_url, spotify_embed_url, youtube_url, youtube_video_url, instagram_url, facebook_url,
  seo_title_pl, seo_title_en, seo_description_pl, seo_description_en,
  section_order,
  rider_items, awards, media_mentions, press_quotes
) values (
  1,
  'Pianista · Improwizator · Gdańsk', 'Pianist · Improviser · Gdańsk',
  'Dominik Kisiel', 'Dominik Kisiel',
  'Pianist Improviser / Seeker of Vibration. Improwizacja jako uważność, terapia dźwiękiem i relacja z przestrzenią.',
  'Pianist Improviser / Seeker of Vibration. Improvisation as mindfulness, sound therapy and a relationship with space.',
  'Premiera', 'Featured release', true,
  '/images/dominik-hero.jpg',
  'Przy otwartym fortepianie — preparacja i rezonans',
  'At the open grand piano — preparation and resonance',
  '2025',
  'Filozofia, doktorat i warsztaty', 'Philosophy, doctorate and workshops',
  'Urodzony w 1994 roku w Lublinie, Dominik Kisiel mieszka, tworzy i wykłada w Gdańsku. Absolwent Akademii Muzycznej im. Stanisława Moniuszki w Gdańsku.',
  'Born in 1994 in Lublin, Dominik Kisiel lives, creates and teaches in Gdańsk. Graduate of the Stanisław Moniuszko Academy of Music in Gdańsk.',
  'Eksploruje akustyczne możliwości fortepianu. Inicjator PIANOWORKS; prowadzi warsztaty improwizacji.',
  'He explores the acoustic grand piano. Creator of PIANOWORKS; leads improvisation workshops.',
  'Mecenat niezależny', 'Independent patronage',
  'Wesprzyj niezależną twórczość na Patronite.',
  'Support independent work on Patronite.',
  'https://patronite.pl/dominikkisiel',
  'Dominik Kisiel (ur. 1994, Lublin) — pianista jazzowy, improwizator, kompozytor i wykładowca Akademii Muzycznej w Gdańsku. Laureat Nagrody Fryderyk.',
  'Dominik Kisiel (b. 1994, Lublin) — jazz pianist, improviser, composer and lecturer at the Academy of Music in Gdańsk. Fryderyk Award laureate.',
  'Dominik Kisiel urodził się w 1994 roku w Lublinie; od lat mieszka, tworzy i wykłada w Gdańsku.',
  'Dominik Kisiel was born in 1994 in Lublin and has long lived, created and taught in Gdańsk.',
  'Kalisz CKiS · Akademia Muzyczna w Gdańsku · Bielska Zadymka Jazzowa · Jazz nad Odrą · Polskie Radio Katowice · NOVUM Jazz Festival',
  'Kalisz CKiS · Academy of Music in Gdańsk · Bielska Zadymka Jazzowa · Jazz on the Odra · Polish Radio Katowice · NOVUM Jazz Festival',
  'booking@kisieldominik.pl',
  'Management & Booking: Jakub Grygiel',
  'Management & Booking: Jakub Grygiel',
  'Koncerty realizowane na podstawie umowy o dzieło. ZAiKS po stronie organizatora.',
  'Concerts are performed under a contract for a specific work (umowa o dzieło). ZAiKS clearance is the organiser’s responsibility.',
  'Gdańsk, Polska', 'Gdańsk, Poland',
  'https://dominikkisiel.bandcamp.com',
  'https://open.spotify.com/artist/0z9KFAGvboZjTA1Li0OYuJ',
  'https://open.spotify.com/embed/artist/0z9KFAGvboZjTA1Li0OYuJ?utm_source=generator&theme=0',
  'https://www.youtube.com/@DominikKisielPiano',
  'https://www.youtube.com/@DominikKisielPiano',
  'https://www.instagram.com/dominik.kisiel.piano/',
  'https://www.facebook.com/dominikkisielpiano/',
  'Dominik Kisiel — Pianista · Improwizator · Gdańsk',
  'Dominik Kisiel — Pianist · Improviser · Gdańsk',
  'Oficjalna strona Dominika Kisiela — koncerty, dyskografia, EPK i booking.',
  'Official website of Dominik Kisiel — concerts, discography, EPK and booking.',
  '["hero","projekty","odsluch","koncerty","dyskografia","edukacja","epk","kontakt"]'::jsonb,
  '[{"id":"r1","text_pl":"Instrument: wyłącznie akustyczny — preferowany fortepian koncertowy/gabinetowy lub sprawne pianino akustyczne. Brak możliwości zagrania recitalu solo na pianinie cyfrowym / stage piano.","text_en":"Instrument: acoustic only — preferred concert/cabinet grand or a well-maintained upright. Solo recital on a digital / stage piano is not possible.","sort_order":1},{"id":"r2","text_pl":"Opcja specjalna: możliwość przywiezienia własnego pianina akustycznego artysty na wózku (wyłącznie sale na parterze / maks. kilka schodków + dodatkowy czas przed koncertem na nastrojenie).","text_en":"Special option: the artist may bring his own acoustic upright on a trolley (ground-floor venues / a few steps max + extra pre-concert time for tuning).","sort_order":2},{"id":"r3","text_pl":"Strojenie: po stronie organizatora w dniu koncertu (440 Hz lub 442 Hz — dowolnie).","text_en":"Tuning: organiser’s responsibility on the concert day (440 Hz or 442 Hz — either is fine).","sort_order":3},{"id":"r4","text_pl":"Preparacja strun: delikatna, nieinwazyjna, zawsze konsultowana wcześniej z opiekunem instrumentu (na fabrycznie nowych / prestiżowych fortepianach klasy Steinway artysta gra bez ingerencji w struny).","text_en":"String preparation: gentle and non-invasive, always agreed in advance with the instrument technician (on brand-new / prestige Steinway-class grands the artist plays without string intervention).","sort_order":4},{"id":"r5","text_pl":"Nagłośnienie i odsłuchy: mikrofony po stronie sali (w kameralnych wnętrzach koncert w pełni akustyczny); brak potrzeby odsłuchów scenicznych (monitorów) w Solo Piano.","text_en":"PA & monitors: house mics (fully acoustic in intimate rooms); no stage monitors required for Solo Piano.","sort_order":5},{"id":"r6","text_pl":"Próba dźwięku: Solo Piano min. 30–60 min; Kwartet / Trio 60–120 min. Woda niegazowana na scenie.","text_en":"Soundcheck: Solo Piano min. 30–60 min; Quartet / Trio 60–120 min. Still water on stage.","sort_order":6},{"id":"r7","text_pl":"Oświetlenie i akustyka: przyciemniona widownia, stonowane światło na fortepian, wyciszenie głośnej klimatyzacji/wentylacji na czas recitalu.","text_en":"Lighting & acoustics: dimmed house, soft light on the piano, loud HVAC/ventilation muted for the recital.","sort_order":7},{"id":"r8","text_pl":"Format koncertu: ok. 60 min (elastycznie 1 ciągły set lub 2 części z krótkim komentarzem).","text_en":"Concert format: approx. 60 min (flexibly one continuous set or two parts with a short spoken intro).","sort_order":8},{"id":"r9","text_pl":"Kwartet / Trio: aktualny stageplot i lista kanałów udostępniane bezpośrednio przez management przed produkcją koncertu.","text_en":"Quartet / Trio: current stage plot and channel list provided directly by management prior to concert production.","sort_order":9}]'::jsonb,
  '[{"id":"a1","text_pl":"Laureat Nagrody Fryderyk — Szymon Zawodny Quintet, Zero Waste","text_en":"Fryderyk Award laureate — Szymon Zawodny Quintet, Zero Waste"}]'::jsonb,
  '[{"id":"m1","outlet":"JazzPRESS","title_pl":"Wywiad: Dominik Kisiel — Uzdrawianie i jedność","title_en":"Interview: Dominik Kisiel — Healing and unity","url":""}]'::jsonb,
  '[]'::jsonb
)
on conflict (id) do update set
  booking_email = excluded.booking_email,
  management_line_pl = excluded.management_line_pl,
  management_line_en = excluded.management_line_en,
  contract_note_pl = excluded.contract_note_pl,
  contract_note_en = excluded.contract_note_en,
  youtube_video_url = excluded.youtube_video_url,
  rider_items = excluded.rider_items,
  updated_at = now();

insert into public.projects (id, tag, title_pl, title_en, subtitle, lineup, description_pl, description_en, sort_order, is_visible) values
('p-solo', 'SOLO PIANO', 'Dominik Kisiel Solo Piano', 'Dominik Kisiel Solo Piano', 'Live in Kalisz, Pieśni vol. II · Pieśni / Hymns · STOP', 'Dominik Kisiel — fortepian', 'Recitale solowe w duchu współczesnej improwizacji akustycznej: swobodna forma, subtelna preparacja strun i praca z rezonansem sali — wokół albumu Live in Kalisz, Pieśni vol. II.', 'Solo recitals in the spirit of contemporary acoustic improvisation: free form, subtle string preparation and hall resonance — around Live in Kalisz, Pieśni vol. II.', 1, true),
('p-trio', 'TRIO', 'Nowe Trio (z Dominikiem Bukowskim)', 'New Trio (with Dominik Bukowski)', 'Nowy projekt triowy — zastąpił dawny duet Delta Scuti', 'Dominik Kisiel — fortepian · Dominik Bukowski — wibrafon (nowy projekt triowy)', 'Nowy projekt triowy z Dominikiem Bukowskim — rozwinięcie dawnego duetu Delta Scuti. Improwizacja akustyczna, przestrzeń i dialog instrumentów melodycznych.', 'A new trio project with Dominik Bukowski — evolved from the former Delta Scuti duo. Acoustic improvisation, space and dialogue between melodic instruments.', 2, true),
('p-quartet', 'QUARTET', 'Dominik Kisiel Quartet', 'Dominik Kisiel Quartet', 'Pulse of Awareness (Vibrant Records) · Exploration', 'Dominik Kisiel (fortepian, perkusja, głos), Liubou Tsudzila (klarnet basowy, flety), Jakub Klemensiewicz (saksofony sopranowy i tenorowy), Michał Bąk (kontrabas)', 'Dostępny na wybrane koncerty i festiwale wokół albumu Pulse of Awareness. Wcześniejsza odsłona Exploration Quartet: Michał Jan Ciesielski, Piotr Szajrych, Antoni Wojnar / Adam Golicki.', 'Available for selected concerts and festivals around Pulse of Awareness. Earlier Exploration Quartet: Michał Jan Ciesielski, Piotr Szajrych, Antoni Wojnar / Adam Golicki.', 3, true),
('p-workshops', 'NA ZAPYTANIE', 'Warsztaty i praca akademicka', 'Workshops & academic work', 'Akademia Muzyczna w Gdańsku · Piano Perspectives 2027', 'Dominik Kisiel — warsztaty improwizacji, wykłady, masterclasses', 'Wykłady i warsztaty improwizacji w Akademii Muzycznej w Gdańsku oraz Piano Perspectives 2027 — dostępne na indywidualne zaproszenie.', 'Lectures and improvisation workshops at the Academy of Music in Gdańsk and Piano Perspectives 2027 — available by individual invitation.', 4, true)
on conflict (id) do update set
  tag = excluded.tag,
  title_pl = excluded.title_pl,
  title_en = excluded.title_en,
  subtitle = excluded.subtitle,
  lineup = excluded.lineup,
  description_pl = excluded.description_pl,
  description_en = excluded.description_en,
  sort_order = excluded.sort_order,
  is_visible = excluded.is_visible;

-- Hide legacy inactive booking cards if they still exist in an older DB
update public.projects set is_visible = false where id in ('p-duo', 'p-collab');

insert into public.concerts (id, event_date, event_time, city, venue, project_name, details_pl, details_en, ticket_url, event_url, kind, status, sort_order) values
('c-oliva-2027', '2027-01-10', '', 'Gdańsk', 'Oliwski Ratusz Kultury', 'Dominik Kisiel / Dominik Bukowski — Nowe Trio', 'Szczegóły i godzina wydarzenia wkrótce.', 'Event details and start time coming soon.', '', '', 'upcoming', 'published', 1),
('c-piano-perspectives-2027', '2027-04', '', 'Gdynia', 'Piano Perspectives', 'Solo Piano + Warsztaty', 'Koncert solowy i warsztaty w ramach festiwalu — dokładna data wkrótce.', 'Solo concert and workshops as part of the festival — exact date coming soon.', '', '', 'upcoming', 'published', 2),
('c-kalisz-2025', '2025-11-22', '', 'Kalisz', 'Centrum Kultury i Sztuki', 'Solo Piano', 'Inauguracja 52. MFPJ — Live in Kalisz, Pieśni vol. II', 'Inauguration of the 52nd International Jazz Pianists Festival', '', '', 'archive', 'published', 10)
on conflict (id) do update set
  event_date = excluded.event_date,
  city = excluded.city,
  venue = excluded.venue,
  project_name = excluded.project_name,
  details_pl = excluded.details_pl,
  details_en = excluded.details_en,
  ticket_url = excluded.ticket_url,
  event_url = excluded.event_url,
  kind = excluded.kind,
  status = excluded.status,
  sort_order = excluded.sort_order;

insert into public.albums (id, title, year, label, category, ensemble, description_pl, description_en, cover_url, bandcamp_url, bandcamp_album_id, spotify_url, is_featured_hero, is_vibrant_records, sort_order) values
('al-kalisz', 'Live in Kalisz, Pieśni – vol. II (Pieśni Mocy)', '2026', 'Vibrant Records', 'autorskie', 'Solo Piano', 'Rejestracja z inauguracji 52. MFPJ w Kaliszu (22.11.2025). Część artystyczna przewodu doktorskiego.', 'Recording from the inauguration of the 52nd International Jazz Pianists Festival in Kalisz (22.11.2025). Artistic component of the PhD.', '/images/albums/live-in-kalisz-vol-2.jpg', 'https://dominikkisiel.bandcamp.com/album/live-in-kalisz-pie-ni-vol-ii', '1949714841', 'https://open.spotify.com/artist/0z9KFAGvboZjTA1Li0OYuJ', true, true, 1),
('al-pulse', 'Pulse of Awareness', '', 'Vibrant Records', 'autorskie', 'Dominik Kisiel Quartet', 'Quartet.', 'Quartet.', '/images/albums/pulse-of-awareness.jpg', 'https://dominikkisiel.bandcamp.com/album/pulse-of-awareness', '2375724079', '', false, true, 2),
('al-piesni', 'Pieśni (vol. I – Pieśni Czasu / Hymns)', '2024', 'Vibrant Records', 'autorskie', 'Solo Piano', 'Solo.', 'Solo.', '/images/albums/piesni-hymns.jpg', 'https://dominikkisiel.bandcamp.com/album/pie-ni-hymns', '1072816658', '', false, true, 3),
('al-stop', 'STOP', '2021', 'Alpaka Records', 'autorskie', 'Solo Piano', 'Solo.', 'Solo.', '/images/albums/stop.jpg', 'https://dominikkisiel.bandcamp.com/album/stop', '1348432884', '', false, false, 4),
('al-exploration', 'Exploration', '2018', 'Alpaka Records', 'autorskie', 'Dominik Kisiel Exploration Quartet', 'Nominacja Fryderyk 2019.', 'Fryderyk 2019 Nominee.', '/images/albums/exploration.jpg', 'https://dominikkisiel.bandcamp.com/album/exploration-2', '3414421592', '', false, false, 5),
('al-late', 'Late Summer', '', '', 'wspolprace', 'Dominik Kisiel & Krzysztof Pawłocki', 'Duo.', 'Duo.', '/images/albums/late-summer.jpg', 'https://dominikkisiel.bandcamp.com/album/late-summer', '2112272732', '', false, false, 9)
on conflict (id) do update set
  label = excluded.label,
  is_vibrant_records = excluded.is_vibrant_records,
  cover_url = excluded.cover_url,
  bandcamp_url = excluded.bandcamp_url,
  bandcamp_album_id = excluded.bandcamp_album_id;
