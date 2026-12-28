-- Dominik Kisiel: wideo „Live in Kalisz” w sekcji Odsłuch, 28.12.2026
-- Wklej w Supabase SQL Editor. Zmienia tylko jedno pole; można uruchomić ponownie.
-- Nie nadpisze innego filmu, jeśli ktoś ustawił go już w panelu.
update public.site_settings
set youtube_video_url = 'https://www.youtube.com/watch?v=t6KbAAgfjEo', updated_at = now()
where id = 1
  and (youtube_video_url = '' or youtube_video_url like '%youtube.com/@%');

-- Kontrola: powinien pokazać link do filmu
select youtube_video_url from public.site_settings where id = 1;
