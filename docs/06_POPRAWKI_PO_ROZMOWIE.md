# Prompt do Cursora — Poprawki strony WWW i CMS-a po rozmowie z Dominikiem (15.12.2026)

> **Kontekst:** Przeprowadzono na żywo przegląd strony z samym artystą (Dominikiem Kisielem). Estetyka i paleta „ECM Editorial Silence” bardzo mu się podobają — **ZACHOWAJ** wszystkie obecne kolory i fonty!

Wdróż poniższe konkretne poprawki merytoryczne, funkcjonalne i wizualne w całym projekcie (zarówno na stronie publicznej, w seed data, jak i w panelu CMS `/admin`). Wykonaj zadania po kolei, bez pomijania żadnego punktu:

---

### 1. KRYTYCZNA POPRAWKA FAKTOGRAFICZNA (Luba + projekty)
- Wyszukaj w całym repozytorium (dane, seed, komponenty, teksty PL/EN, CMS) wszelkie wystąpienia frazy **`flet barokowy`** / **`baroque flute`** przy **Liubou Tsudzila** i zmień je na **`flety`** (EN: **`flutes`**). To był poważny błąd merytoryczny wyłapany przez Dominika!
- Zaktualizuj sekcję **Projekty / Składy** (i dane w CMS) zgodnie z realnymi priorytetami na 2027:
  1. **Dominik Kisiel Solo Piano** *(Priorytet #1 — recitale solowe w duchu współczesnej improwizacji akustycznej, „Live in Kalisz, Pieśni vol. II”)*
  2. **Nowe Trio (z Dominikiem Bukowskim)** *(Priorytet #2 — zastąpiło dawny duet „Delta Scuti”; opisać jako nowy projekt triowy, trzeci muzyk do łatwej edycji z CMS-a)*
  3. **Dominik Kisiel Quartet** *(„Pulse of Awareness” — dostępny na wybrane koncerty i festiwale)*
  4. **Warsztaty i praca akademicka** *(opcjonalnie/na zapytanie — Akademia Muzyczna w Gdańsku, zaplanowane warsztaty na Piano Perspectives 2027; NIE eksponować agresywnie jako główny produkt sprzedażowy)*
- **USUŃ z aktywnych kart bookingowych** nieaktywne duety (duet *Delta Scuti* z Bukowskim — już nie istnieje, zastąpiony przez Trio; duet z Pawłockim *Late Summer* i z Klemensiewiczem *Cassubia* zostają wyłącznie w archiwalnej Dyskografii jako wydane płyty!). Nie eksponuj też zespołu *Húrra* ani projektów czysto komercyjnych (*Demarczyk*).

### 2. NAPRAWA BŁĘDÓW WIZUALNYCH ZAUWAŻONYCH NA ŻYWO
- **Przycisk Patronite:** Napraw zniekształcony / przesadnie powiększony przycisk Patronite (musi mieć normalną, spójną wysokość, padding i typografię jak pozostałe przyciski drugorzędne; bez rozciągania na szerokość kontenera).
- **Hero portrait:** Delikatnie zmniejsz/zrównoważ maksymalną wysokość i marginesy zdjęcia portretowego w Hero na desktopie i mobile, tak aby na standardowym laptopie (1366×768 / 1440×900) mieściło się elegancko w pierwszym ekranie bez wrażenia przytłaczającego rozmiaru, zachowując pełną widoczność dłoni artysty nad strunami.
- **Favicon (`DK`):** Zastąp domyślny favicon Next.js (`N`) czystym, minimalistycznym monogramem **`DK`** (SVG + `icon.svg` / `apple-icon` w `src/app/`) w palecie strony: tło `#181510` lub `#604528`, litery `DK` szeryfowe (w stylu Cormorant Garamond / Georgia) w kolorze `#FAF3E5` z subtelną ramką `#C8A878`.

### 3. SEKCJA ODSŁUCH (`#odsluch`) — SPOTIFY + YOUTUBE VIDEO + „KUP PŁYTĘ” (BANDCAMP)
- Zamiast dublować player Bandcamp obok Spotify:
  - Lewa kolumna: **Oficjalny embed Spotify** (`https://open.spotify.com/embed/artist/0z9KFAGvboZjTA1Li0OYuJ?utm_source=generator&theme=0`).
  - Prawa kolumna: **Sekcja Wideo z YouTube** (responsywny odtwarzacz 16:9 z polem URL edytowalnym w CMS-ie w ustawieniach/mediach — na start podepnij oficjalny kanał / wyróżnione wideo z `https://www.youtube.com/@DominikKisielPiano`, przygotowane tak, by jednym wklejeniem linku w CMS podmienić je na nadchodzące wideo *Live in Kalisz*).
- Poniżej lub obok wyraźna, elegancka karta/przycisk CTA: **„Kup płytę (CD / Digital) — Bandcamp”** kierująca na `https://dominikkisiel.bandcamp.com` z krótkim dopiskiem, że Bandcamp to oficjalny sklep wydawnictwa **Vibrant Records** (płyty fizyczne i cyfrowe).

### 4. DYSKOGRAFIA — WŁASNA WYTWÓRNIA `VIBRANT RECORDS` + ROZWIJANIE LISTY
- Dodaj w modelu płyty (CMS + frontend) pole/flagę **`label`** (np. `Vibrant Records`) oraz **`isVibrantRecords: boolean`**.
- Dodaj w filtrach dyskografii wyraźną zakładkę/filtr **`Vibrant Records`** (z krótkim opisem w podtytule lub badge'u: *„Autorska wytwórnia Dominika Kisiela”*) obok filtrów *Wszystkie / Solo / Zespoły*. Oznacz płyty wydane pod Vibrant Records subtelnym badge'em `VIBRANT RECORDS`.
- Ponieważ Dominik ma znacznie więcej płyt niż pierwotnie wprowadzono: wyświetl domyślnie **wybrane „perełki”** (np. 6 na desktopie, 4 na mobile) + elegancki przycisk **„Pokaż pełną dyskografię” / „Zwiń”** (rozwijający wszystkie pozostałe pozycje dodane z CMS-a).

### 5. KONCERTY — LINK DO BILETÓW + LINK DO WYDARZENIA + REALNE TERMINY 2027
- Rozszerz model koncertów (frontend + panel CMS `/admin`) o DWA niezależne, opcjonalne linki dla każdego koncertu:
  - **`ticketUrl`** → przycisk **„Bilety”** (primary/walnut)
  - **`eventUrl`** → przycisk **„Wydarzenie”** (secondary/outline)
- Zastąp puste/placeholderowe koncerty (jeśli zostały) wyłącznie potwierdzonymi terminami 2027 z rozmowy (bez zmyślania fikcyjnych dat!):
  1. **10.01.2027** — Gdańsk, **Oliwski Ratusz Kultury** — *Dominik Kisiel / Dominik Bukowski — Nowe Trio* (godz. 18:00/19:00 — do potwierdzenia w CMS, zostawić puste pola `ticketUrl` i `eventUrl` gotowe do uzupełnienia).
  2. **Kwiecień 2027** — Gdynia, **Piano Perspectives** — *Solo Piano + Warsztaty* (data dzienna do uzupełnienia w CMS).

### 6. ROZDZIELENIE: OSOBNY RIDER TECHNICZNY (`/rider`) vs OSOBNY PRESS KIT (`/press-kit`)
Dominik zwrócił uwagę na kluczową różnicę branżową — rozdziel dotychczasowe `/rider` na dwie czyste, drukowalne podstrony (obie z przyciskiem **„Pobierz / Drukuj PDF”** i czystym `@media print` CSS oraz linkami w stopce i sekcji Kontakt):
1. **`/rider` — Rider Techniczny (wyłącznie dla realizatorów i organizatorów koncertu):**
   - Zakładki/sekcje: **Solo Piano** oraz **Kwartet / Trio** (z informacją, że pełny stageplot Kwartetu jest aktualizowany w CMS).
   - Dokładne, zweryfikowane fakty dla **Solo Piano**:
     - Instrument: wyłącznie akustyczny — preferowany **fortepian koncertowy/gabinetowy** lub sprawne **pianino akustyczne**. **Brak możliwości zagrania recitalu solo na pianinie cyfrowym / stage piano.**
     - Opcja specjalna: możliwość przywiezienia **własnego pianina akustycznego artysty na wózku** (wyłącznie sale na parterze / maks. kilka schodków + dodatkowy czas przed koncertem na nastrojenie).
     - Strojenie: po stronie organizatora w dniu koncertu (**440 Hz lub 442 Hz — dowolnie**).
     - Preparacja strun: delikatna, nieinwazyjna, **zawsze konsultowana wcześniej z opiekunem instrumentu** (na fabrycznie nowych / prestiżowych fortepianach klasy Steinway artysta gra bez ingerencji w struny).
     - Nagłośnienie i odsłuchy: mikrofony po stronie sali (w kameralnych wnętrzach koncert w pełni akustyczny); **brak potrzeby odsłuchów scenicznych (monitorów)** w Solo Piano.
     - Próba dźwięku (soundcheck): **Solo Piano: min. 30–60 min**; **Kwartet: 60–120 min**.
     - Oświetlenie i akustyka: przyciemniona widownia, stonowane światło na fortepian, wyciszenie głośnej klimatyzacji/wentylacji na czas recitalu.
     - Format koncertu: ok. 60 min (elastycznie 1 ciągły set lub 2 części z krótkim komentarzem).
2. **`/press-kit` — Press Kit / Press Pack (dla mediów, festiwali i promotorów):**
   - Pełne bio (krótkie 1-akapitowe do skopiowania jednym kliknięciem + długie biogramy), kluczowe wyróżnienia (Fryderyk 2025, nominacja Fryderyk 2019, 52. MFPJ w Kaliszu, Akademia Muzyczna w Gdańsku, wytwórnia Vibrant Records), aktywne formaty koncertowe, wybrane albumy, oficjalne linki, miejsce na **zdjęcia prasowe w wysokiej rozdzielczości z podpisem fotografa** (zarządzane w CMS) oraz bezpośredni kontakt bookingowy.

### 7. PRASA, KONTAKT I EMAIL BOOKINGOWY
- W sekcji **Prasa / Media** zadbaj o możliwość podpinania prawdziwych linków do wywiadów/artykułów (np. *JazzPRESS / RadioJAZZ.FM*) zarządzanych z CMS-a — bez żadnych wymyślonych cytatów.
- Zmień placeholderowy adres e-mail kontaktowy w całym serwisie (i ustawieniach CMS) na **`booking@kisieldominik.pl`** (z łatwą edycją w CMS) oraz ustaw docelową domenę/canonical na **`https://kisieldominik.pl`**, z dopiskiem **Management & Booking: Jakub Grygiel**.
- Dopisz w stopce/kontakcie klarowną informację: koncerty realizowane na podstawie **umowy o dzieło** (ZAiKS po stronie organizatora).

### 8. WERYFIKACJA
- Uruchom `npm run build` oraz sprawdź brak błędów TypeScript/ESLint.
- Upewnij się, że na szerokości `375px` (mobile) nie ma żadnego poziomego scrolla, a przycisk Patronite oraz Hero wyglądają nienagannie.
