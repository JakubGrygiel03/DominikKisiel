-- Dominik Kisiel — seed data (run after schema.sql / migration_2026_12_post_meeting.sql)
-- Mirrors src/data/default-content.ts (full bios, philosophy, awards, media, 13 albums)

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
  'Pianista · Improwizator · Gdańsk', 'Pianist · Improviser · Gdańsk', 'Dominik Kisiel', 'Dominik Kisiel', 'Pianist Improviser / Seeker of Vibration. Improwizacja jako uważność, terapia dźwiękiem i relacja z przestrzenią.', 'Pianist Improviser / Seeker of Vibration. Improvisation as mindfulness, sound therapy and a relationship with space.',
  'Premiera', 'Featured release', true,
  '/images/dominik-hero.jpg', 'Przy otwartym fortepianie — preparacja i rezonans', 'At the open grand piano — preparation and resonance', '2025',
  'Filozofia, doktorat i warsztaty', 'Philosophy, doctorate and workshops',
  'Urodzony w 1994 roku w Lublinie, Dominik Kisiel mieszka, tworzy i wykłada w Gdańsku. Absolwent Akademii Muzycznej im. Stanisława Moniuszki w Gdańsku (klasa fortepianu jazzowego m.in. prof. Włodzimierza Nahornego oraz dra hab. Sławomira Jaskułke), wykładowca Katedry Jazzu i Muzyki Estradowej oraz doktorant Szkoły Doktorskiej aMuz. Album Live in Kalisz, Pieśni – vol. II stanowi część artystyczną jego przewodu doktorskiego.', 'Born in 1994 in Lublin, Dominik Kisiel lives, creates and teaches in Gdańsk. A graduate of the Stanisław Moniuszko Academy of Music in Gdańsk (jazz piano class of Prof. Włodzimierz Nahorny and Dr. Hab. Sławomir Jaskułke), lecturer in the Department of Jazz and Stage Music and PhD candidate at the Academy’s Doctoral School. The album Live in Kalisz, Pieśni – vol. II forms the artistic component of his doctoral dissertation.',
  'Eksploruje akustyczne możliwości fortepianu — subtelną preparację strun i naturalne współbrzmienia harmoniczne. Inicjator projektu PIANOWORKS oraz Jazzowych Koncertów Improwizowanych; prowadzi warsztaty improwizacji, wykłady i masterclasses. Inspiruje się m.in. fizyką kwantową, geometrią i kosmologią (Delta Scuti).', 'He explores the acoustic possibilities of the grand piano — subtle string preparation and natural harmonic resonance. Creator of PIANOWORKS and Improvised Jazz Concerts; he leads improvisation workshops, lectures and masterclasses. Inspired by quantum physics, geometry and cosmology (Delta Scuti).',
  'Mecenat niezależny', 'Independent patronage', 'Wesprzyj niezależną twórczość na Patronite — koncerty, nagrania i projekty edukacyjne.', 'Support independent work on Patronite — concerts, recordings and educational projects.', 'https://patronite.pl/dominikkisiel',
  'Dominik Kisiel (ur. 1994, Lublin) — pianista jazzowy, improwizator, kompozytor i wykładowca Akademii Muzycznej w Gdańsku. Laureat Nagrody Fryderyk 2025 — Fonograficzny Debiut Roku – Jazz (Szymon Zawodny Quintet — Zero Waste). Twórca PIANOWORKS; album Live in Kalisz, Pieśni – vol. II jest częścią artystyczną jego doktoratu.', 'Dominik Kisiel (b. 1994, Lublin) — jazz pianist, improviser, composer and lecturer at the Academy of Music in Gdańsk. Fryderyk Award 2025 laureate — Jazz Phonographic Debut of the Year (Szymon Zawodny Quintet — Zero Waste). Creator of PIANOWORKS; Live in Kalisz, Pieśni – vol. II forms the artistic part of his PhD.', 'Dominik Kisiel urodził się w 1994 roku w Lublinie; od lat mieszka, tworzy i wykłada w Gdańsku. Absolwent Akademii Muzycznej im. Stanisława Moniuszki w Gdańsku (klasa fortepianu jazzowego m.in. pod kierunkiem prof. Włodzimierza Nahornego oraz dra hab. Sławomira Jaskułke), wykładowca Katedry Jazzu i Muzyki Estradowej oraz doktorant Szkoły Doktorskiej tej uczelni.

Jako Pianist Improviser / Seeker of Vibration eksploruje akustyczne możliwości fortepianu, subtelną preparację strun i naturalne współbrzmienia. Improwizację traktuje jako akt uważności, terapii dźwiękiem i budowania relacji z przestrzenią. Inspiruje się fizyką kwantową, geometrią i kosmologią (Delta Scuti).

Laureat Nagrody Fryderyk 2025 (Fonograficzny Debiut Roku – Jazz) z Szymon Zawodny Quintet za album Zero Waste; nominowany do Fryderyka 2019 (Fonograficzny Debiut Roku – Jazz) za Exploration. Aniołek Jazzowy 2018 i I miejsce na LOTOS Jazz Festival — 20. Bielskiej Zadymce Jazzowej; Nagroda Główna Gdyńskiego Sax Clubu; I miejsce („Nowa Nadzieja Jazzu”) NOVUM Jazz Festival 2018; laureat 3rd World’s Best Musician Competition. Stypendysta MKiDN, Marszałka Województwa Pomorskiego oraz Prezydenta Miasta Gdańska.

Inicjator PIANOWORKS i Jazzowych Koncertów Improwizowanych. Prowadzi warsztaty, wykłady i masterclasses. Album Live in Kalisz, Pieśni – vol. II (Vibrant Records, 2026) — rejestracja z inauguracji 52. MFPJ w Kaliszu — stanowi część artystyczną przewodu doktorskiego.', 'Dominik Kisiel was born in 1994 in Lublin and has long lived, created and taught in Gdańsk. A graduate of the Stanisław Moniuszko Academy of Music in Gdańsk (jazz piano class of Prof. Włodzimierz Nahorny and Dr. Hab. Sławomir Jaskułke), he lectures in the Department of Jazz and Stage Music and is a PhD candidate at the Academy’s Doctoral School.

As Pianist Improviser / Seeker of Vibration he explores the acoustic grand piano, subtle string preparation and natural harmonic resonance. Improvisation is mindfulness, sound therapy and a relationship with space — inspired by quantum physics, geometry and cosmology (Delta Scuti).

Fryderyk Award 2025 laureate (Jazz Phonographic Debut of the Year) with Szymon Zawodny Quintet for Zero Waste; Fryderyk 2019 nominee (Jazz Phonographic Debut) for Exploration. Aniołek Jazzowy 2018 & 1st Prize at LOTOS Jazz Festival — Bielska Zadymka Jazzowa; Grand Prix at Gdyński Sax Club; 1st Prize (“New Hope of Jazz”) at NOVUM Jazz Festival 2018; international laureate of the 3rd World’s Best Musician Competition. Scholarships from the Ministry of Culture, the Marshal of Pomerania and the Mayor of Gdańsk.

Creator of PIANOWORKS and Improvised Jazz Concerts; leads workshops, lectures and masterclasses. Live in Kalisz, Pieśni – vol. II (Vibrant Records, 2026) — recorded at the inauguration of the 52nd International Jazz Pianists Festival in Kalisz — forms the artistic component of his doctorate.',
  'Kalisz CKiS · Akademia Muzyczna w Gdańsku · Bielska Zadymka Jazzowa · Jazz nad Odrą · Polskie Radio Katowice · NOVUM Jazz Festival', 'Kalisz CKiS · Academy of Music in Gdańsk · Bielska Zadymka Jazzowa · Jazz on the Odra · Polish Radio Katowice · NOVUM Jazz Festival',
  'booking@kisieldominik.pl', 'Management & Booking: Jakub Grygiel', 'Management & Booking: Jakub Grygiel', 'Koncerty realizowane na podstawie umowy o dzieło. ZAiKS po stronie organizatora.', 'Concerts are performed under a contract for a specific work (umowa o dzieło). ZAiKS clearance is the organiser’s responsibility.', 'Gdańsk, Polska', 'Gdańsk, Poland',
  'https://dominikkisiel.bandcamp.com', 'https://open.spotify.com/artist/0z9KFAGvboZjTA1Li0OYuJ', 'https://open.spotify.com/embed/artist/0z9KFAGvboZjTA1Li0OYuJ?utm_source=generator&theme=0', 'https://www.youtube.com/@DominikKisielPiano', 'https://www.youtube.com/@DominikKisielPiano', 'https://www.instagram.com/dominik.kisiel.piano/', 'https://www.facebook.com/dominikkisielpiano/',
  'Dominik Kisiel — Pianista · Improwizator · Gdańsk', 'Dominik Kisiel — Pianist · Improviser · Gdańsk', 'Oficjalna strona Dominika Kisiela — pianisty jazzowego, improwizatora i wykładowcy Akademii Muzycznej w Gdańsku. Koncerty, dyskografia, EPK i booking.', 'Official website of Dominik Kisiel — jazz pianist, improviser and lecturer at the Academy of Music in Gdańsk. Concerts, discography, EPK and booking.',
  '["hero","projekty","odsluch","koncerty","dyskografia","edukacja","epk","kontakt"]'::jsonb,
  '[{"id":"r1","text_pl":"Instrument: wyłącznie akustyczny — preferowany fortepian koncertowy/gabinetowy lub sprawne pianino akustyczne. Brak możliwości zagrania recitalu solo na pianinie cyfrowym / stage piano.","text_en":"Instrument: acoustic only — preferred concert/cabinet grand or a well-maintained upright. Solo recital on a digital / stage piano is not possible.","sort_order":1},{"id":"r2","text_pl":"Opcja specjalna: możliwość przywiezienia własnego pianina akustycznego artysty na wózku (wyłącznie sale na parterze / maks. kilka schodków + dodatkowy czas przed koncertem na nastrojenie).","text_en":"Special option: the artist may bring his own acoustic upright on a trolley (ground-floor venues / a few steps max + extra pre-concert time for tuning).","sort_order":2},{"id":"r3","text_pl":"Strojenie: po stronie organizatora w dniu koncertu (440 Hz lub 442 Hz — dowolnie).","text_en":"Tuning: organiser’s responsibility on the concert day (440 Hz or 442 Hz — either is fine).","sort_order":3},{"id":"r4","text_pl":"Preparacja strun: delikatna, nieinwazyjna, zawsze konsultowana wcześniej z opiekunem instrumentu (na fabrycznie nowych / prestiżowych fortepianach klasy Steinway artysta gra bez ingerencji w struny).","text_en":"String preparation: gentle and non-invasive, always agreed in advance with the instrument technician (on brand-new / prestige Steinway-class grands the artist plays without string intervention).","sort_order":4},{"id":"r5","text_pl":"Nagłośnienie i odsłuchy: mikrofony po stronie sali (w kameralnych wnętrzach koncert w pełni akustyczny); brak potrzeby odsłuchów scenicznych (monitorów) w Solo Piano.","text_en":"PA & monitors: house mics (fully acoustic in intimate rooms); no stage monitors required for Solo Piano.","sort_order":5},{"id":"r6","text_pl":"Próba dźwięku: Solo Piano min. 30–60 min; Kwartet / Trio 60–120 min. Woda niegazowana na scenie.","text_en":"Soundcheck: Solo Piano min. 30–60 min; Quartet / Trio 60–120 min. Still water on stage.","sort_order":6},{"id":"r7","text_pl":"Oświetlenie i akustyka: przyciemniona widownia, stonowane światło na fortepian, wyciszenie głośnej klimatyzacji/wentylacji na czas recitalu.","text_en":"Lighting & acoustics: dimmed house, soft light on the piano, loud HVAC/ventilation muted for the recital.","sort_order":7},{"id":"r8","text_pl":"Format koncertu: ok. 60 min (elastycznie 1 ciągły set lub 2 części z krótkim komentarzem).","text_en":"Concert format: approx. 60 min (flexibly one continuous set or two parts with a short spoken intro).","sort_order":8},{"id":"r9","text_pl":"Kwartet / Trio: aktualny stageplot i lista kanałów udostępniane bezpośrednio przez management przed produkcją koncertu.","text_en":"Quartet / Trio: current stage plot and channel list provided directly by management prior to concert production.","sort_order":9}]'::jsonb,
  '[{"id":"a1","text_pl":"Laureat Nagrody Fryderyk 2025 — Fonograficzny Debiut Roku – Jazz (Szymon Zawodny Quintet, album Zero Waste)","text_en":"Fryderyk Award 2025 laureate — Jazz Phonographic Debut of the Year (Szymon Zawodny Quintet, album Zero Waste)"},{"id":"a2","text_pl":"Nominacja do Nagrody Fryderyk 2019 — Fonograficzny Debiut Roku – Jazz (Exploration)","text_en":"Fryderyk 2019 Nominee — Jazz Phonographic Debut of the Year (Exploration)"},{"id":"a3","text_pl":"Aniołek Jazzowy 2018 & I miejsce — LOTOS Jazz Festival / 20. Bielska Zadymka Jazzowa","text_en":"Aniołek Jazzowy 2018 & 1st Prize — LOTOS Jazz Festival / Bielska Zadymka Jazzowa"},{"id":"a4","text_pl":"Nagroda Główna (I miejsce) — XX Ogólnopolski Przegląd Młodych Zespołów Jazzowych i Bluesowych, Gdyński Sax Club","text_en":"Grand Prix (1st Prize) — 20th National Review of Young Jazz & Blues Bands, Gdyński Sax Club"},{"id":"a5","text_pl":"I miejsce („Nowa Nadzieja Jazzu”) — NOVUM Jazz Festival 2018, Łomża","text_en":"1st Prize (“New Hope of Jazz”) — NOVUM Jazz Festival 2018, Łomża"},{"id":"a6","text_pl":"Laureat międzynarodowy — 3rd World’s Best Musician Competition","text_en":"International laureate — 3rd World’s Best Musician Competition"},{"id":"a7","text_pl":"Stypendia: MKiDN, Marszałek Województwa Pomorskiego, Prezydent Miasta Gdańska (Fundusz Twórczy)","text_en":"Scholarships: Ministry of Culture, Marshal of Pomerania, Mayor of Gdańsk (Creative Fund)"}]'::jsonb,
  '[{"id":"m1","outlet":"JazzPRESS","title_pl":"Wywiad: Dominik Kisiel — Uzdrawianie i jedność","title_en":"Interview: Dominik Kisiel — Healing and unity","url":"https://www.jazzpress.pl/wyroznione/dominik-kisiel-uzdrawianie-i-jednosc"},{"id":"m2","outlet":"RadioJAZZ.FM","title_pl":"Audycja JazzPRESSjonizm","title_en":"JazzPRESSjonizm broadcast","url":""},{"id":"m3","outlet":"Jazz Forum","title_pl":"Premiera albumu Live in Kalisz, Pieśni vol. II","title_en":"Album release: Live in Kalisz, Pieśni vol. II","url":"https://jazzforum.com.pl/main/news/dominik-kisiel-premiera"},{"id":"m4","outlet":"Polskie Radio","title_pl":"Live at Radio Katowice","title_en":"Live at Radio Katowice","url":""},{"id":"m5","outlet":"jazz.pl","title_pl":"Recenzja: Live in Kalisz, Pieśni vol. II","title_en":"Review: Live in Kalisz, Pieśni vol. II","url":"https://jazz.pl/dominik-kisiel-live-in-kalisz-piesni-vol-ii-piesni-mocy-vibrant-records/"},{"id":"m6","outlet":"JazzPRESS","title_pl":"Recenzja: Pieśni i Late Summer","title_en":"Review: Pieśni and Late Summer","url":"https://jazzpress.pl/index.php/plyty/dominik-kisiel-domowa-kameralna-strefa-komfortu"}]'::jsonb,
  '[]'::jsonb
)
on conflict (id) do update set
  hero_eyebrow_pl = excluded.hero_eyebrow_pl,
  hero_eyebrow_en = excluded.hero_eyebrow_en,
  hero_title_pl = excluded.hero_title_pl,
  hero_title_en = excluded.hero_title_en,
  hero_subtitle_pl = excluded.hero_subtitle_pl,
  hero_subtitle_en = excluded.hero_subtitle_en,
  featured_release_label_pl = excluded.featured_release_label_pl,
  featured_release_label_en = excluded.featured_release_label_en,
  featured_release_visible = excluded.featured_release_visible,
  portrait_url = excluded.portrait_url,
  portrait_caption_pl = excluded.portrait_caption_pl,
  portrait_caption_en = excluded.portrait_caption_en,
  portrait_year = excluded.portrait_year,
  philosophy_heading_pl = excluded.philosophy_heading_pl,
  philosophy_heading_en = excluded.philosophy_heading_en,
  philosophy_p1_pl = excluded.philosophy_p1_pl,
  philosophy_p1_en = excluded.philosophy_p1_en,
  philosophy_p2_pl = excluded.philosophy_p2_pl,
  philosophy_p2_en = excluded.philosophy_p2_en,
  patronite_title_pl = excluded.patronite_title_pl,
  patronite_title_en = excluded.patronite_title_en,
  patronite_description_pl = excluded.patronite_description_pl,
  patronite_description_en = excluded.patronite_description_en,
  patronite_url = excluded.patronite_url,
  bio_short_pl = excluded.bio_short_pl,
  bio_short_en = excluded.bio_short_en,
  bio_long_pl = excluded.bio_long_pl,
  bio_long_en = excluded.bio_long_en,
  stages_strip_pl = excluded.stages_strip_pl,
  stages_strip_en = excluded.stages_strip_en,
  booking_email = excluded.booking_email,
  management_line_pl = excluded.management_line_pl,
  management_line_en = excluded.management_line_en,
  contract_note_pl = excluded.contract_note_pl,
  contract_note_en = excluded.contract_note_en,
  city_country_pl = excluded.city_country_pl,
  city_country_en = excluded.city_country_en,
  bandcamp_url = excluded.bandcamp_url,
  spotify_url = excluded.spotify_url,
  spotify_embed_url = excluded.spotify_embed_url,
  youtube_url = excluded.youtube_url,
  youtube_video_url = excluded.youtube_video_url,
  instagram_url = excluded.instagram_url,
  facebook_url = excluded.facebook_url,
  seo_title_pl = excluded.seo_title_pl,
  seo_title_en = excluded.seo_title_en,
  seo_description_pl = excluded.seo_description_pl,
  seo_description_en = excluded.seo_description_en,
  section_order = excluded.section_order,
  rider_items = excluded.rider_items,
  awards = excluded.awards,
  media_mentions = excluded.media_mentions,
  press_quotes = excluded.press_quotes,
  updated_at = now();

insert into public.projects (id, tag, title_pl, title_en, subtitle, lineup, description_pl, description_en, sort_order, is_visible) values
('p-solo', 'SOLO PIANO', 'Dominik Kisiel Solo Piano', 'Dominik Kisiel Solo Piano', 'Live in Kalisz, Pieśni vol. II · Pieśni / Hymns · STOP', 'Dominik Kisiel — fortepian', 'Recitale solowe w duchu współczesnej improwizacji akustycznej: swobodna forma, subtelna preparacja strun i praca z rezonansem sali — wokół albumu Live in Kalisz, Pieśni vol. II.', 'Solo recitals in the spirit of contemporary acoustic improvisation: free form, subtle string preparation and hall resonance — around Live in Kalisz, Pieśni vol. II.', 1, true),
('p-trio', 'TRIO', 'FABULI (Bukowski Kisiel Wybrańczyk)', 'FABULI (Bukowski Kisiel Wybrańczyk)', 'Nowy projekt triowy — zastąpił dawny duet Delta Scuti', 'Dominik Bukowski – wibrafon, Dominik Kisiel – fortepian, Patrycja Wybrańczyk – perkusja', 'Trio Dominika Bukowskiego, Dominika Kisiela i Patrycji Wybrańczyk — rozwinięcie dawnego duetu Delta Scuti. Swobodna improwizacja, przestrzeń oraz dialog wibrafonu i fortepianu z perkusją.', 'A trio of Dominik Bukowski, Dominik Kisiel and Patrycja Wybrańczyk — evolved from the former Delta Scuti duo. Free improvisation, space and a dialogue of vibraphone and piano with drums.', 2, true),
('p-quartet', 'QUARTET', 'Dominik Kisiel Quartet', 'Dominik Kisiel Quartet', 'Pulse of Awareness (Vibrant Records) · Exploration (nominacja Fryderyk)', 'Dominik Kisiel (fortepian, perkusja, głos), Liubou Tsudzila (klarnet basowy, flety), Jakub Klemensiewicz (saksofony sopranowy i tenorowy), Michał Bąk (kontrabas)', 'Dostępny na wybrane koncerty i festiwale wokół albumu Pulse of Awareness. Wcześniejsza odsłona Exploration Quartet: Michał Jan Ciesielski, Piotr Szajrych, Antoni Wojnar / Adam Golicki.', 'Available for selected concerts and festivals around Pulse of Awareness. Earlier Exploration Quartet: Michał Jan Ciesielski, Piotr Szajrych, Antoni Wojnar / Adam Golicki.', 3, true),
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
('c-oliva-2027', '2027-01-10', '18:00', 'Gdańsk', 'Oliwski Ratusz Kultury', 'Bukowski Kisiel Wybrańczyk – FABULI', '', '', 'https://www.kupbilecik.pl/pl/event/219750/gdansk/bukowski-kisiel-wybranczyk-fabuli', 'https://kulturalnie.pomorze.pl/wydarzenia/bukowski-kisiel-wybranczyk-fabuli/', 'upcoming', 'published', 1),
('c-piano-perspectives-2027', '2027-04', '', 'Gdynia', 'Piano Perspectives', 'Solo Piano + Warsztaty', 'Koncert solowy i warsztaty w ramach festiwalu — dokładna data wkrótce.', 'Solo concert and workshops as part of the festival — exact date coming soon.', '', '', 'upcoming', 'published', 2),
('c-kalisz-2025', '2025-11-21', '', 'Kalisz', 'Centrum Kultury i Sztuki', 'Solo Piano', 'Inauguracja 52. Międzynarodowego Festiwalu Pianistów Jazzowych — nagranie Live in Kalisz, Pieśni vol. II', 'Inauguration of the 52nd International Jazz Pianists Festival — recording of Live in Kalisz, Pieśni vol. II', '', '', 'archive', 'published', 10),
('c-gdansk', '2024–2025', '', 'Gdańsk / Trójmiasto', 'Akademia Muzyczna w Gdańsku i sceny trójmiejskie', 'PIANOWORKS / Quartet / Kameralne', 'PIANOWORKS, Pulse of Awareness, projekty kameralne i trio', 'PIANOWORKS, Pulse of Awareness, chamber projects and trio', '', '', 'archive', 'published', 11),
('c-bielsko', '2018-01-01', '', 'Bielsko-Biała', 'LOTOS Jazz Festival — Bielska Zadymka Jazzowa', 'Solo / Ensemble', 'Aniołek Jazzowy 2018 & I miejsce', 'Aniołek Jazzowy 2018 & 1st Prize', '', '', 'archive', 'published', 12),
('c-wroclaw', '2019-01-01', '', 'Wrocław', 'Festiwal Jazz nad Odrą', 'Ensemble', 'Występ na Festiwalu Jazz nad Odrą', 'Performance at Jazz on the Odra Festival', '', '', 'archive', 'published', 13),
('c-katowice', '2018-01-01', '', 'Katowice', 'Studio Koncertowe Polskiego Radia Katowice', 'Exploration Quartet', 'Live at Radio Katowice', 'Live at Radio Katowice', '', '', 'archive', 'published', 14),
('c-lomza', '2018-01-01', '', 'Łomża', 'NOVUM Jazz Festival', 'Ensemble', 'I miejsce — Nowa Nadzieja Jazzu', '1st Prize — New Hope of Jazz', '', '', 'archive', 'published', 15)
on conflict (id) do update set
  event_date = excluded.event_date,
  event_time = excluded.event_time,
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
('al-kalisz', 'Live in Kalisz, Pieśni – vol. II (Pieśni Mocy)', '2026', 'Vibrant Records', 'autorskie', 'Solo Piano', 'Rejestracja z inauguracji 52. MFPJ w Kaliszu (21.11.2025). Część artystyczna przewodu doktorskiego.', 'Recording from the inauguration of the 52nd International Jazz Pianists Festival in Kalisz (21.11.2025). Artistic component of the PhD.', '/images/albums/live-in-kalisz-vol-2.jpg', 'https://dominikkisiel.bandcamp.com/album/live-in-kalisz-pie-ni-vol-ii', '1949714841', 'https://open.spotify.com/artist/0z9KFAGvboZjTA1Li0OYuJ', true, true, 1),
('al-pulse', 'Pulse of Awareness', '2025', 'Vibrant Records', 'autorskie', 'Dominik Kisiel Quartet', 'Dominik Kisiel Quartet z Liubou Tsudzila, Jakubem Klemensiewiczem i Michałem Bąkiem.', 'Dominik Kisiel Quartet with Liubou Tsudzila, Jakub Klemensiewicz and Michał Bąk.', '/images/albums/pulse-of-awareness.jpg', 'https://dominikkisiel.bandcamp.com/album/pulse-of-awareness', '2375724079', 'https://open.spotify.com/artist/0z9KFAGvboZjTA1Li0OYuJ', false, true, 2),
('al-piesni', 'Pieśni (vol. I – Pieśni Czasu / Hymns)', '2024', 'Vibrant Records', 'autorskie', 'Solo Piano', 'Solo piano — Pieśni Czasu / Hymns.', 'Solo piano — Hymns / Pieśni Czasu.', '/images/albums/piesni-hymns.jpg', 'https://dominikkisiel.bandcamp.com/album/pie-ni-hymns', '1072816658', 'https://open.spotify.com/artist/0z9KFAGvboZjTA1Li0OYuJ', false, true, 3),
('al-stop', 'STOP', '2021', 'Alpaka Records', 'autorskie', 'Solo Piano', 'Solo piano — Alpaka Records (AR015).', 'Solo piano — Alpaka Records (AR015).', '/images/albums/stop.jpg', 'https://dominikkisiel.bandcamp.com/album/stop', '1348432884', 'https://open.spotify.com/artist/0z9KFAGvboZjTA1Li0OYuJ', false, false, 4),
('al-exploration', 'Exploration', '2018', 'Alpaka Records', 'autorskie', 'Dominik Kisiel Exploration Quartet', 'Nominacja do Fryderyka 2019 — Fonograficzny Debiut Roku – Jazz.', 'Fryderyk 2019 Nominee — Jazz Phonographic Debut of the Year.', '/images/albums/exploration.jpg', 'https://dominikkisiel.bandcamp.com/album/exploration-2', '3414421592', 'https://open.spotify.com/artist/0z9KFAGvboZjTA1Li0OYuJ', false, false, 5),
('al-radio', 'Live at Radio Katowice', '2018', 'Polskie Radio Katowice', 'autorskie', 'Dominik Kisiel Exploration Quartet', 'Nagranie koncertowe ze Studia Koncertowego Polskiego Radia Katowice.', 'Live recording from Polish Radio Katowice Concert Studio.', '', '', '', '', false, false, 6),
('al-zero', 'Zero Waste', '2024', 'Soliton', 'wspolprace', 'Szymon Zawodny Quintet', 'Laureat Nagrody Fryderyk 2025 (Fonograficzny Debiut Roku – Jazz). Skład m.in.: Szymon Zawodny, Szymon Kowalik, Dominik Kisiel, Konrad Żołnierek / Michał Bąk, Mikołaj Stańko.', 'Fryderyk Award 2025 laureate (Jazz Phonographic Debut of the Year). Lineup includes Szymon Zawodny, Szymon Kowalik, Dominik Kisiel, Konrad Żołnierek / Michał Bąk, Mikołaj Stańko.', '', '', '', '', false, false, 7),
('al-delta', 'Delta Scuti', '2021', 'Go North Records', 'wspolprace', 'Dominik Bukowski & Dominik Kisiel', 'Wibrafon, fortepian, Fender Rhodes — inspiracja pulsującymi gwiazdami zmiennymi typu Delta Scuti.', 'Vibraphone, piano, Fender Rhodes — inspired by pulsating Delta Scuti variable stars.', '', '', '', '', false, false, 8),
('al-late', 'Late Summer', '2023', 'Grigio Records', 'wspolprace', 'Dominik Kisiel & Krzysztof Pawłocki', 'Fortepian i gitara — Late Summer.', 'Piano and guitar — Late Summer.', '/images/albums/late-summer.jpg', 'https://dominikkisiel.bandcamp.com/album/late-summer', '2112272732', '', false, false, 9),
('al-hurra', 'In Search of Waves', '2022', '', 'wspolprace', 'Húrra', 'Album Húrra — In Search of Waves.', 'Húrra album — In Search of Waves.', '', '', '', '', false, false, 10),
('al-cassubia', 'Cassubia – Live At Sfinks 700', '2018', '', 'wspolprace', 'Jakub Klemensiewicz & Dominik Kisiel', 'Saksofon i fortepian — live at Sfinks 700.', 'Saxophone and piano — live at Sfinks 700.', '', '', '', '', false, false, 11),
('al-tryptyk', 'Tryptyk Biłgorajski', '', '', 'wspolprace', 'Magda Kuraś Quintet', 'Współpraca z Magda Kuraś Quintet.', 'Collaboration with Magda Kuraś Quintet.', '', '', '', '', false, false, 12),
('al-defragmentation', 'Defragmentation of Mind', '2026', '', 'wspolprace', 'Szymon Zawodny Quintet', 'Szymon Zawodny Quintet — Defragmentation of Mind.', 'Szymon Zawodny Quintet — Defragmentation of Mind.', '', '', '', '', false, false, 13)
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
