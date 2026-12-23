-- Dominik Kisiel — linki prasowe i opis tria FABULI, 23.12.2026
-- Wklej w Supabase SQL Editor. Można uruchomić ponownie; nie nadpisuje pozostałej treści CMS.

-- 1. Opis tria: tylko jeśli nadal jest stary tekst
update public.projects
set description_pl = 'Trio Dominika Bukowskiego, Dominika Kisiela i Patrycji Wybrańczyk — rozwinięcie dawnego duetu Delta Scuti. Swobodna improwizacja, przestrzeń oraz dialog wibrafonu i fortepianu z perkusją.'
where id = 'p-trio' and description_pl = 'Nowy projekt triowy z Dominikiem Bukowskim — rozwinięcie dawnego duetu Delta Scuti. Improwizacja akustyczna, przestrzeń i dialog instrumentów melodycznych.';

update public.projects
set description_en = 'A trio of Dominik Bukowski, Dominik Kisiel and Patrycja Wybrańczyk — evolved from the former Delta Scuti duo. Free improvisation, space and a dialogue of vibraphone and piano with drums.'
where id = 'p-trio' and description_en = 'A new trio project with Dominik Bukowski — evolved from the former Delta Scuti duo. Acoustic improvisation, space and dialogue between melodic instruments.';

-- 2. Linki w sekcji Prasa: uzupełnia puste adresy m1 i m3, zachowuje resztę wpisów
update public.site_settings
set media_mentions = (
  select coalesce(jsonb_agg(
    case
      when item->>'id' = 'm1' and coalesce(item->>'url', '') = ''
        then item || '{"url":"https://www.jazzpress.pl/wyroznione/dominik-kisiel-uzdrawianie-i-jednosc"}'::jsonb
      when item->>'id' = 'm3' and coalesce(item->>'url', '') = ''
        then item || '{"title_pl":"Premiera albumu Live in Kalisz, Pieśni vol. II","title_en":"Album release: Live in Kalisz, Pieśni vol. II","url":"https://jazzforum.com.pl/main/news/dominik-kisiel-premiera"}'::jsonb
      else item
    end order by position), '[]'::jsonb)
  from jsonb_array_elements(media_mentions) with ordinality as t(item, position)
), updated_at = now()
where id = 1;

-- 3. Dwie recenzje: dodaj tylko te, których jeszcze nie ma
update public.site_settings
set media_mentions = media_mentions || (
  select coalesce(jsonb_agg(new_item), '[]'::jsonb)
  from jsonb_array_elements('[{"id": "m5", "outlet": "jazz.pl", "title_pl": "Recenzja: Live in Kalisz, Pieśni vol. II", "title_en": "Review: Live in Kalisz, Pieśni vol. II", "url": "https://jazz.pl/dominik-kisiel-live-in-kalisz-piesni-vol-ii-piesni-mocy-vibrant-records/"}, {"id": "m6", "outlet": "JazzPRESS", "title_pl": "Recenzja: Pieśni i Late Summer", "title_en": "Review: Pieśni and Late Summer", "url": "https://jazzpress.pl/index.php/plyty/dominik-kisiel-domowa-kameralna-strefa-komfortu"}]'::jsonb) as new_item
  where not exists (
    select 1 from jsonb_array_elements(media_mentions) as old_item
    where old_item->>'id' = new_item->>'id' or old_item->>'url' = new_item->>'url'
  )
), updated_at = now()
where id = 1;
