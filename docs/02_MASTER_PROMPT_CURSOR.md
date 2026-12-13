# KOMPLETNY MASTER PROMPT DLA CURSORA — Strona Artystyczna + Panel CMS: Dominik Kisiel

> **Jak użyć tego promptu w Cursorze (od zera do gotowego produktu):**
> 1. Utwórz pusty folder projektu w Cursorze (np. `DominikKisiel`) i skopiuj ten plik do `docs/02_MASTER_PROMPT_CURSOR.md`.
> 2. Otwórz tryb **Agent / Composer** (zalecany model: Claude Sonnet / Opus lub Gemini Pro).
> 3. Wpisz polecenie startowe:
>    `Przeczytaj dokładnie @docs/02_MASTER_PROMPT_CURSOR.md i zrealizuj cały projekt od zera (stronę publiczną PL/EN, widok /rider PDF oraz kompletny, działający panel /admin CMS wraz z bazą Supabase i bezkonfiguracyjnym trybem lokalnym/demo) zgodnie ze wszystkimi 7 fazami. Nie pomijaj żadnej funkcji ani szczegółu.`

---

## ROLA I STANDARD JAKOŚCI

Wciel się w rolę **Principal Product Designera i Senior Full-Stack Architecta** ze studia **Grygiel Studio** (ten sam poziom inżynierii, czystości i UX, co w projektach `trzywiatry.pl` i `wowash.pl`). Twoim zadaniem jest zaprojektowanie i zbudowanie od zera kompletnej aplikacji webowej dla polskiego pianisty jazzowego, improwizatora, kompozytora i wykładowcy Akademii Muzycznej w Gdańsku — **Dominika Kisiela**, składającej się z:

1. **Oficjalnej, dwujęzycznej (PL / EN) strony artystycznej (`/`)** + dedykowanej strony technicznej do druku PDF (**`/rider`**) + polityki prywatności (**`/polityka-prywatnosci`**).
2. **Kompletnego, działającego Panelu CMS (`/admin` + `/admin/logowanie`)** zaprojektowanego z myślą o wygodnej obsłudze zarówno z komputera, jak i z telefonu (**PWA**), pozwalającego artyście samodzielnie edytować **każdą sekcję strony (PL/EN)**, dodawać koncerty i płyty, zarządzać materiałami EPK/Rider oraz obsługiwać przychodzące zapytania bookingowe.

**ŻELAZNA ZASADA WIARYGODNOŚCI (ZERO ATRAP I ZMYŚLEŃ):**
* Wszystkie dane o Dominiku Kisielu muszą być w **100% prawdziwe i zgodne z sekcją 2** (zero błędnego miejsca urodzenia, zero zmyślonych przyszłych dat koncertów, zero zmyślonych cytatów przypisanych *Jazz Forum* / *JazzPRESS*, zero ogólnych linków typu `bandcamp.com`, zero fałszywego paska audio bez dźwięku i zero twarzy obcych ludzi ze stocka udających Dominika!).
* Wszystkie funkcje w Panelu CMS (`/admin`) muszą **NAPRAWDĘ DZIAŁAĆ** (pełny CRUD, zapis, publikacja, rewalidacja strony publicznej, przesłanie formularza z `/` pojawia się od razu w Skrzynce Zapytań w `/admin`!) — zarówno po podpięciu bazy **Supabase**, jak i od razu po `npm run dev` w **bezkonfiguracyjnym trybie lokalnym** (do pokazania gotowego dema klientowi w 2 minuty!).

---

## 1. DESIGN SYSTEM I KOLORY (DOKŁADNA PALETA Z „TRZY WIATRY”)

Zarówno **strona publiczna**, **`/rider`**, jak i **Panel CMS `/admin`** muszą używać spójnej, ciepłej, rzemieślniczej palety barw przeniesionej **1:1 z projektu `trzywiatry.pl`**:

### Dokładne tokeny CSS (`app/globals.css`)
```css
:root {
  --czerwony: #9c644e;    /* Główny akcent: ciepła terakota (główne CTA, aktywne zakładki/filtry, badge „NOWE”, scrollbar) */
  --ceglany: #d39058;     /* Akcent uzupełniający: ciepły bursztyn/miedź (hover, ::selection, akcenty na ciemnych sekcjach) */
  --szary: #aaa9a5;       /* Ciepły kamienny szary (delikatne obramowania, linie, ikony pomocnicze) */
  --bialy: #ffffff;       /* Czysta biel (sticky nawigacja, sidebar CMS, wyróżnione karty, pola formularza) */
  --czarny: #010101;      /* Głęboka czerń tuszu (tekst główny, nagłówki, kontrastowe sekcje ciemne: odsłuch, stopka) */
  --krem: #f4efe8;        /* Ciepły papier / krem (główne tło strony publicznej i obszaru roboczego CMS) */
  --papier: #f4efe8;      /* Alias tła głównego */
  --nav: #ffffff;         /* Tło górnej nawigacji */

  /* Kontrastowe pochodne WCAG AA spójne z paletą: */
  --tekst-pomocniczy: #57534d;          /* Czytelny tekst drugorzędny na #f4efe8 i #ffffff */
  --tekst-ciemne-muted: #b8b4ac;        /* Czytelny tekst drugorzędny na ciemnym #010101 */
  --powierzchnia-ciepla: #faf7f2;       /* Subtelna tonacja kart i pól na tle #f4efe8 */
  --obramowanie: rgba(1, 1, 1, 0.11);   /* Cienkie, eleganckie ramki na jasnym tle */
  --obramowanie-ciemne: rgba(244, 239, 232, 0.16);
  --czerwony-hover: #83513d;            /* Hover głównych przycisków terakotowych */
  --sukces: #4d7358;                    /* Stonowana zieleń szałwiowa (status: Opublikowany / Online / Zapisano) */
  --ostrzezenie: #b57234;               /* Stonowany bursztyn (status: Szkic / W trakcie) */
  --blad: #a63d3d;                      /* Stonowany karmin (walidacja / usuwanie) */
}
```

### Jak stosować paletę na stronie i w CMS-ie:
* **Strona publiczna:**
  * Nawigacja górna: czyste `#FFFFFF` z cienką linią dolną, tekst `#010101`, aktywny stan i aktywny język `PL/EN` w kolorze `#9C644E`.
  * Tło główne (`body`): ciepły papier `#F4EFE8`, tekst `#010101`, opisy `#57534D`.
  * Karty (Premiera, Projekty, Albumy, EPK, Formularz): `#FFFFFF` lub `#FAF7F2` z cienką obwódką `var(--obramowanie)`, zero ciężkich cieni; hover obramowania w `#9C644E` / `#D39058`.
  * Kontrastowe sekcje ciemne (**Sekcja Odsłuchu & Wideo Live** oraz **Stopka**): głębokie `#010101` z tekstem `#F4EFE8` i akcentami `#D39058` — tworzy szlachetny rytm „fortepian na papierze”.
* **Panel CMS (`/admin`):**
  * Obszar roboczy na ciepłym papierze `#F4EFE8`, boczny sidebar i górny pasek narzędzi na czystej bieli `#FFFFFF` z wyraźnymi cienkimi ramkami `var(--obramowanie)`.
  * Aktywna zakładka w sidebarze: delikatne tło `#F4EFE8`, lewy akcent lub tekst w terakocie `#9C644E`.
  * Główny przycisk „Opublikuj zmiany” oraz „Dodaj ...”: `#9C644E` (hover `#83513D`), tekst `#FFFFFF`.
  * Przycisk pomocniczy „Zapisz szkic”: biały z ramką i tekstem `#010101`, hover ramki `#9C644E`.
* **Zaznaczenie (`::selection`):** tło `#D39058`, tekst `#FFFFFF`.
* **Scrollbar:** cienki, `rgb(156 100 78 / 0.42)`, hover `#9C644E`.

### Typografia (`next/font/google`, obowiązkowo `subsets: ['latin', 'latin-ext']`)
* **Display / Nagłówki (`--font-serif`):** `Cormorant Garamond` (`400, 500, 600` + kursywa) — klasyczna, koncertowa elegancja nawiązująca do okładki *Live in Kalisz*.
* **Interfejs i treść (`--font-sans`):** `Geist` (lub `Inter`) — czysta, nowoczesna czytelność na stronie i w formularzach CMS.
* **Etykiety, daty, metryki, kod/rider (`--font-mono`):** `Space Mono` (`400, 700`, `letter-spacing: 0.06em`) — rzemieślniczy znak rozpoznawczy z *Trzy Wiatry*.

### Higiena CSS / Mobile (standard produkcyjny Trzy Wiatry)
* **NIE ustawiaj `overflow-x: hidden` na `html` lub `body`** — użyj `overflow-x: clip` na kontenerze `.site-frame`.
* Ustaw `scroll-padding-top` na `html` pod sticky nawigację, aby linki kotwicowe nigdy nie zasłaniały nagłówków sekcji.
* 0 px poziomego przewijania na szerokości `360px–390px` zarówno na `/`, jak i w `/admin`.

---

## 2. 100% ZWERYFIKOWANE DANE O DOMINIKU KISIELU (DANE STARTOWE I SEED)

Wszystkie dane w `src/data/default-content.ts` oraz `supabase/seed.sql` muszą być oparte wyłącznie na poniższych faktach:

### Biografia i tożsamość
* **Imię i nazwisko:** Dominik Kisiel
* **Urodzony:** **1994 r., Lublin** *(UWAGA: NIE „ur. w Gdańsku”!)* — od lat mieszka, tworzy i wykłada w **Gdańsku**.
* **Wykształcenie i uczelnia:** Absolwent **Akademii Muzycznej im. Stanisława Moniuszki w Gdańsku** (klasa fortepianu jazzowego m.in. pod kierunkiem prof. Włodzimierza Nahornego oraz dra hab. Sławomira Jaskułke), wykładowca Katedry Jazzu i Muzyki Estradowej oraz doktorant w Szkole Doktorskiej tej uczelni.
* **Filozofia i działalność artystyczna:** Pianista, improwizator, kompozytor (*„Pianist Improviser / Seeker of Vibration”*). Eksploruje akustyczne możliwości fortepianu (w tym subtelną preparację strun) i naturalne współbrzmienia harmoniczne. Traktuje improwizację jako świadomy akt uważności, terapii dźwiękiem i budowania relacji z przestrzenią. Inspiruje się m.in. fizyką kwantową i kosmologią (*Delta Scuti*).
* **Edukacja i projekty uczelniane:** Inicjator autorskiego projektu koncertowo-edukacyjnego ***PIANOWORKS*** oraz *Jazzowych Koncertów Improwizowanych*; prowadzi warsztaty improwizacji, wykłady i *masterclasses*. Album *Live in Kalisz, Pieśni – vol. II* stanowi część artystyczną jego przewodu doktorskiego.

### Prawdziwe linki zewnętrzne (DOKŁADNE URL-E)
* **Bandcamp:** `https://dominikkisiel.bandcamp.com`
* **Spotify:** `https://open.spotify.com/artist/0z9KFAGvboZjTA1Li0OYuJ`
* **Spotify Embed URL:** `https://open.spotify.com/embed/artist/0z9KFAGvboZjTA1Li0OYuJ?utm_source=generator&theme=0`
* **YouTube:** `https://www.youtube.com/@DominikKisielPiano`
* **Instagram:** `https://www.instagram.com/dominik.kisiel.piano/`
* **Facebook:** `https://www.facebook.com/dominikkisielpiano/`
* **Patronite:** `https://patronite.pl/dominikkisiel`
* **E-mail bookingowy:** domyślnie `kontakt@dominikkisiel.pl` (edytowalny z poziomu `/admin/ustawienia`, z komentarzem w kodzie do potwierdzenia z artystą przed wdrożeniem domeny).

### Zweryfikowane nagrody i stypendia
1. **Laureat Nagrody Fryderyk** — jako członek *Szymon Zawodny Quintet* za album *Zero Waste*.
2. **Nominacja do Nagrody Fryderyk 2019** — *Fonograficzny Debiut Roku – Jazz* za album *Exploration* (*Dominik Kisiel Exploration Quartet*).
3. **Aniołek Jazzowy 2018 & I miejsce** — *LOTOS Jazz Festival — 20. Bielska Zadymka Jazzowa*.
4. **Nagroda Główna (I miejsce)** — *XX Ogólnopolski Przegląd Młodych Zespołów Jazzowych i Bluesowych* Gdyńskiego Sax Clubu.
5. **I miejsce („Nowa Nadzieja Jazzu”)** — *NOVUM Jazz Festival 2018* w Łomży.
6. **Laureat międzynarodowy** — *3rd World’s Best Musician Competition*.
7. **Stypendia:** Stypendysta Ministra Kultury i Dziedzictwa Narodowego, Marszałka Województwa Pomorskiego oraz Prezydenta Miasta Gdańska (m.in. Fundusz Twórczy Miasta Gdańska).

### 4 główne projekty koncertowe (domyślne wpisy w CMS)
1. **Solo Piano** (`SOLO`) — *Live in Kalisz, Pieśni vol. II (2026) · Pieśni / Hymns (2024) · STOP (2021)*. Recitale solowe na fortepian akustyczny, swobodna improwizacja, subtelna preparacja i praca z rezonansem sali.
2. **Dominik Kisiel Quartet** (`QUARTET`) — *Pulse of Awareness (Vibrant Records) · Exploration (nominacja do Fryderyka)*. Aktualny skład kameralny (*Pulse of Awareness*): **Dominik Kisiel** (fortepian, instrumenty perkusyjne, głos), **Liubou Tsudzila** (klarnet basowy, flet barokowy), **Jakub Klemensiewicz** (saksofony sopranowy i tenorowy), **Michał Bąk** (kontrabas). *(Wcześniejsza odsłona Exploration Quartet: Michał Jan Ciesielski, Piotr Szajrych, Antoni Wojnar / Adam Golicki).*
3. **Duety kameralne** (`DUO`) — **Dominik Bukowski & Dominik Kisiel** (*Delta Scuti*, wibrafon i fortepian), **Dominik Kisiel & Krzysztof Pawłocki** (*Late Summer*, fortepian i gitara), **Jakub Klemensiewicz & Dominik Kisiel** (*Cassubia*, saksofon i fortepian).
4. **Współprace** (`COLLABORATIONS`) — **Szymon Zawodny Quintet** (*Zero Waste* — laureat Nagrody Fryderyk), **Húrra** (*In Search of Waves*), **Magda Kuraś Quintet** (*Tryptyk Biłgorajski*), **Adam Skorczewski Quintet** (*Stream of Consciousness*).

### 12 zweryfikowanych albumów w dyskografii (domyślne wpisy w CMS)
**Autorskie (`autorskie`):**
1. *Live in Kalisz, Pieśni – vol. II (Pieśni Mocy)* — `2026` · Vibrant Records · Solo Piano *(wyróżniony w Hero; rejestracja z 22.11.2025 na otwarciu 52. MFPJ w Kaliszu, część artystyczna doktoratu)*
2. *Pulse of Awareness* — Vibrant Records · Dominik Kisiel Quartet *(z Liubou Tsudzila, Jakubem Klemensiewiczem, Michałem Bąkiem)*
3. *Pieśni (vol. I – Pieśni Czasu / Hymns)* — `2024` · Vibrant Records · Solo Piano
4. *STOP* — `2021` · Alpaka Records · Solo Piano
5. *Exploration* — `2018` · Alpaka Records · Dominik Kisiel Exploration Quartet *(Nominacja do Fryderyka 2019)*
6. *Live at Radio Katowice* — `2018` · Polskie Radio Katowice · Dominik Kisiel Exploration Quartet

**Duety i współprace (`wspolprace`):**
7. *Zero Waste* — Szymon Zawodny Quintet *(Laureat Nagrody Fryderyk)*
8. *Delta Scuti* — `2021` · Dominik Bukowski & Dominik Kisiel
9. *Late Summer* — Dominik Kisiel & Krzysztof Pawłocki
10. *In Search of Waves* — `2022` · Húrra
11. *Cassubia – Live At Sfinks 700* — `2018` · Jakub Klemensiewicz & Dominik Kisiel
12. *Tryptyk Biłgorajski* — Magda Kuraś Quintet

### Koncerty — ZAKAZ ZMYŚLONYCH PRZYSZŁYCH DAT!
* **Nadchodzące (`upcoming`):** domyślnie pusta lista (gotowa do natychmiastowego dodawania dat w `/admin/koncerty`!). Gdy lista nadchodzących jest pusta, strona główna wyświetla estetyczną kartę *„Nowe terminy koncertów na sezon 2027 w przygotowaniu”* z przyciskiem **„Zapytaj o termin koncertu”** i **„Zapisz się na powiadomienia”**.
* **Wybrane sceny i archiwum (`archive` — 100% prawda):**
  * `22.11.2025` · **Kalisz — Centrum Kultury i Sztuki** · Inauguracja 52. Międzynarodowego Festiwalu Pianistów Jazzowych (Solo Piano — nagranie *Live in Kalisz, Pieśni vol. II*)
  * **Gdańsk / Trójmiasto** · Akademia Muzyczna w Gdańsku i sceny trójmiejskie (*PIANOWORKS*, *Pulse of Awareness*, projekty kameralne i trio)
  * **Bielsko-Biała** · LOTOS Jazz Festival — Bielska Zadymka Jazzowa (Aniołek Jazzowy & I miejsce)
  * **Wrocław** · Festiwal Jazz nad Odrą
  * **Katowice** · Studio Koncertowe Polskiego Radia Katowice (*Live at Radio Katowice*)
  * **Łomża** · NOVUM Jazz Festival (I miejsce — Nowa Nadzieja Jazzu)

### Prasa i publikacje (ZAKAZ ZMYŚLONYCH CYTATÓW!)
* Prawdziwe odniesienia medialne: **JazzPRESS** (wywiad *„Dominik Kisiel: Uzdrawianie i jedność”* oraz recenzje), **RadioJAZZ.FM** (audycja *JazzPRESSjonizm*), **Jazz Forum** (relacje festiwalowe i recenzje), **Polskie Radio** (*Live at Radio Katowice*).
* W CMS (`/admin/epk`) osobne pole na dodanie autoryzowanych cytatów prasowych po akceptacji artysty (domyślnie puste, zero zmyślonych słów w cudzysłowie!).

---

## 3. ZDJĘCIA I KOMPONENT `<EditorialArtwork />`

1. **Absolutny zakaz wrzucania losowych twarzy ludzi ze stocka (Unsplash/Pexels) ani wygasających linków AI (`lh3.googleusercontent.com/aida/...`)!**
2. Przygotuj strukturę `public/images/` (`dominik-hero.jpg`, `dominik-philosophy.jpg`, `albums/*.jpg`) oraz obsługę URL-i z Supabase Storage (dla zdjęć wgrywanych później bezpośrednio z panelu `/admin`!).
3. Stwórz komponent `<EditorialArtwork />`:
   * Gdy obraz istnieje (lokalnie w `public/images/` lub wgrany przez CMS), wyświetla go czysto w proporcjach `3:4` (portret) lub `1:1` (okładka).
   * Gdy fizyczny plik nie został jeszcze wrzucony, renderuje **elegancką, typograficzną okładkę w stylu ECM / wydawnictwa papierowego w palecie Trzy Wiatry** (tytuł, rok, wytwórnia, subtelna geometria linii/strun SVG — nigdy zepsuta ikona obrazka ani cudza twarz!).
4. Wygeneruj w katalogu głównym plik **`JAK_PODMIENIC_ZDJECIA.md`** z listą dokładnych nazw plików (okładki z `dominikkisiel.bandcamp.com` + zdjęcia prasowe od Dominika / Liubou Tsudzila) oraz instrukcją, jak je wgrać bezpośrednio przez Panel CMS `/admin`.

---

## 4. STACK TECHNOLOGICZNY I ARCHITEKTURA DANYCH (PRODUKCJA + TRYB DEMO)

Zbuduj projekt na sprawdzonym stacku **Grygiel Studio** (jak `trzywiatry.pl` — **0 zł/mies. utrzymania** na darmowych planach Vercel + Supabase + Resend):

* **Framework:** Next.js (najnowszy stabilny App Router) + React + TypeScript (`strict: true`).
* **Stylowanie:** Tailwind CSS v4 + zmienne CSS w `app/globals.css`.
* **Walidacja i formularze:** `zod` (walidacja API i formularzy CMS).
* **Ikony i animacje:** `lucide-react` + `framer-motion` (oszczędnie, płynnie, z `prefers-reduced-motion`, zakaz chowania całych sekcji pod zacinającym się `opacity: 0`!).
* **Baza danych, Auth i Storage:** `@supabase/supabase-js` + `@supabase/ssr`.
* **PWA:** `app/manifest.ts` (lub `public/manifest.webmanifest`) umożliwiający dodanie strony i panelu `/admin` na ekran główny telefonu Dominika.

### Kluczowa architektura: Dual-Mode Repository (`src/lib/cms/repository.ts`)
Aby projekt działał **natychmiast na prezentacji dla Dominika (bez żadnej konfiguracji)** ORAZ był **w 100% gotowy na produkcję po wpisaniu kluczy `.env`**, zbuduj czysty adapter repozytorium:
1. **Tryb Produkcyjny (gdy w `.env.local` są `NEXT_PUBLIC_SUPABASE_URL` i `NEXT_PUBLIC_SUPABASE_ANON_KEY` + `SUPABASE_SERVICE_ROLE_KEY`):**
   * Strona publiczna (`/`, `/rider`) czyta opublikowane dane z tabel Supabase (z `revalidatePath` po każdym zapisie w CMS).
   * Panel `/admin` chroniony jest prawdziwym logowaniem **Supabase Auth** (middleware / server guard przekierowujący niezalogowanych na `/admin/logowanie`).
   * Upload zdjęć, okładek, Ridera PDF i paczki zdjęć zapisuje pliki w **Supabase Storage (bucket `media`)**.
   * Formularz kontaktowy `/api/contact` zapisuje zapytanie do tabeli `inquiries` w Supabase ORAZ opcjonalnie wysyła e-mail powiadomienia przez **Resend** (`RESEND_API_KEY`).
2. **Tryb Lokalny / Demo (gdy brak zmiennych Supabase — zero błędów, 100% działania!):**
   * Dane startują z `src/data/default-content.ts` i są przechowywane w lokalnym pliku JSON w katalogu `.local-cms-data/cms-store.json` po stronie serwera (z automatycznym fallbackiem in-memory, jeśli środowisko jest read-only jak serverless Vercel bez Supabase!).
   * Upload plików w trybie lokalnym działa realnie (zapis do `public/uploads/` lub DataURL z limitem rozmiaru w trybie read-only), więc można na żywo przetestować zmianę portretu Hero czy okładki!
   * Logowanie na `/admin/logowanie` w trybie lokalnym wyświetla elegancki, jawny przycisk **„Wejdź w trybie podglądu lokalnego (Demo)”** (lub proste hasło z `ADMIN_DEMO_PASSWORD`, domyślnie np. `dominik2026` wyraźnie podane w trybie demo), dzięki czemu Jakub może pokazać Dominikowi działający CMS od razu!
   * **Wszystkie zmiany zapisane w `/admin` (np. dodanie nowego koncertu, edycja tytułu Hero, zmiana bio, wysłanie zapytania z formularza na `/`) są NATYCHMIAST widoczne na stronie publicznej `/` i w skrzynce `/admin/zapytania`!**

---

## 5. ARCHITEKTURA STRONY PUBLICZNEJ (`/`, `/rider`, `/polityka-prywatnosci`)

### Nawigacja główna (`#FFFFFF`, sticky)
* Logo typograficzne: **DOMINIK KISIEL** (`Cormorant Garamond`) + subtelne `GDAŃSK` (`Space Mono`).
* Linki: `Projekty`, `Koncerty`, `Dyskografia`, `Edukacja`, `Press Kit (EPK)`, `Kontakt`.
* Przełącznik **`PL` / `EN`** (terakota `#9C644E` dla aktywnego, 100% tłumaczeń, zapis w `localStorage`, aktualizacja `<html lang>`).
* Pełny **Mobile Drawer** (Escape, blokada scrolla, zamykanie po wyborze sekcji).

### 8 sekcji strony głównej `/` (wszystkie zasilane danymi z CMS!)
1. **Hero (`#hero`, tło `#F4EFE8`):**
   * Eyebrow (`Space Mono`, `#9C644E`), H1 `Dominik Kisiel`, podtytuł.
   * Karta Wyróżnionej Premiery (`#FFFFFF`): *Live in Kalisz — Pieśni vol. II (Vibrant Records, 2026)* + przyciski **`Posłuchaj`** (płynny skok do sekcji Odsłuchu z prawdziwym Spotify Embedem) oraz **`Booking / Kontakt`**.
   * Prawa kolumna: Portret `3:4` (`<EditorialArtwork />`) z podpisem i rokiem (edytowalne w CMS!).
2. **Projekty koncertowe (`#projekty`):**
   * Siatka 2×2 widocznych projektów z CMS-a (Solo Piano, Dominik Kisiel Quartet, Duety kameralne, Współprace) z instrumentarium i pełnymi składami.
   * Przycisk **`Zapytaj o ten skład →`** przewija do `#kontakt`, ustawia intencję na „Booking koncertowy” i automatycznie wybiera ten projekt.
3. **Odsłuch i Wideo Live (`#odsluch`, kontrastowa ciemna sekcja `#010101`):**
   * Prawdziwy, działający **Spotify Artist Embed** (`https://open.spotify.com/embed/artist/0z9KFAGvboZjTA1Li0OYuJ?utm_source=generator&theme=0`, ładowany wydajnie z `loading="lazy"`).
   * Obok elegancki blok wideo/sklepu: bezpośrednie przyciski do **YouTube (`@DominikKisielPiano`)** (*Live in Kalisz*, *Pianoworks LIVE*) oraz **Bandcamp (`dominikkisiel.bandcamp.com`)** po płyty CD i pliki FLAC/WAV.
4. **Koncerty i Wybrane Sceny (`#koncerty`):**
   * Zakładki: **`Nadchodzące`** (z licznikiem; jeśli brak nadchodzących — spokojny komunikat na sezon 2027 + CTA do bookingu i newslettera) oraz **`Wybrane sceny i archiwum`** (prawdziwa tabela: 22.11.2025 Kalisz 52. MFPJ, Gdańsk/aMuz, Bielska Zadymka, Jazz nad Odrą, PR Katowice, NOVUM).
   * Na dole sekcji edytowalny z CMS pasek „Wybrane sceny i festiwale”.
5. **Dyskografia (`#dyskografia`):**
   * Filtry `Wszystkie` · `Autorskie` · `Duety i współprace` z licznikami.
   * Siatka 12 albumów (zasilana z CMS) z `<EditorialArtwork />`, rokiem, wytwórnią, składem, przyciskiem **„Szczegóły”** (elegancki modal z pełnym opisem i składem) oraz prawdziwymi linkami do Bandcampa i Spotify.
6. **Filozofia, Doktorat, Warsztaty i Wsparcie (`#edukacja`):**
   * Lewa kolumna: filozofia gry, preparacja fortepianu, Szkoła Doktorska aMuz w Gdańsku, projekt *PIANOWORKS*, oferta warsztatów / *masterclasses* + przycisk **`Zaproś na warsztaty →`** (wybiera w formularzu „Warsztaty / Edukacja”).
   * Prawa kolumna: dwie dopracowane białe karty:
     * **Mecenat niezależny (Patronite)** → prawdziwy link `https://patronite.pl/dominikkisiel`.
     * **Powiadomienia o koncertach (Newsletter)** → działający zapis e-maila do endpointu `/api/newsletter` (wpada od razu do zakładki Newsletter w `/admin/filozofia`!).
7. **Strefa dla Organizatorów i Mediów — EPK (`#epk`):**
   * **A. Nota biograficzna (PL/EN):** przełącznik `Krótkie` / `Długie` + działający przycisk **`Kopiuj bio`** (toast „Skopiowano”).
   * **B. Rider fortepianowy:** kluczowe wymagania (edytowalne w CMS) + przycisk **`Otwórz i zapisz Rider PDF`** kierujący na `/rider` (plus przycisk pobrania wgranego PDF-a, jeśli artysta wgrał własny plik w CMS).
   * **C. Nagrody, prasa i zdjęcia HD:** lista nagród i stypendiów, prawdziwe odniesienia prasowe (*JazzPRESS*, *Jazz Forum*, *RadioJAZZ.FM*, *Polskie Radio*), opcjonalne autoryzowane cytaty z CMS + link do pobrania paczki zdjęć HD (lub szybkiego zapytania prasowego).
8. **Kontakt i Booking (`#kontakt`):**
   * Przełącznik intencji: `Booking koncertowy` · `Warsztaty / Masterclass` · `Media / Wywiad` · `Współpraca artystyczna`.
   * Formularz wysyłający dane na `/api/contact`: **zapisuje wiadomość do Skrzynki Zapytań w `/admin/zapytania`**, wysyła e-mail (jeśli ustawiono Resend), a po wysłaniu wyświetla eleganckie podsumowanie z przyciskami **`Skopiuj treść zapytania`** i **`Otwórz w programie pocztowym (mailto:)`**.
   * Prawa kolumna: bezpośredni klikalny e-mail, Gdańsk (Polska) oraz wszystkie 6 prawdziwych linków (Bandcamp, Spotify, YouTube, Instagram, Facebook, Patronite).

### Podstrona `/rider` (Karta Techniczna i Press Sheet do druku PDF)
* Czyta aktualne bio, składy, wymagania fortepianowe i dane kontaktowe **bezpośrednio z CMS-a** (w aktualnym języku PL lub EN!).
* Przycisk **`Drukuj / Zapisz jako PDF`** (`window.print()`) + czyste style `@media print` generujące elegancki dokument A4 gotowy dla filharmonii i festiwali.

### Stopka (Ciemna `#010101`)
* 3–4 uporządkowane kolumny, wszystkie 6 prawdziwych linków, link do `/rider`, dyskretny link „Panel artysty” (`/admin`), link do `/polityka-prywatnosci` i copyright `© 2026 Dominik Kisiel · Gdańsk`.

---

## 6. ARCHITEKTURA KOMPLETNEGO PANELU CMS (`/admin`)

Panel CMS bazuje na czytelnym układzie z `dominik_kisiel_panel_cms.html`, ale jest **przebudowany na paletę Trzy Wiatry, w pełni funkcjonalny (CRUD) i przyjazny na telefonie**:

### Wspólny Shell Panelu (`app/admin/layout.tsx`)
* **Lewy Sidebar (`#FFFFFF`, szer. `260px` na desktopie; na mobile wysuwany drawer z przyciskiem menu):**
  * Nagłówek: **Dominik Kisiel** + etykieta `STUDIO CMS` (`#9C644E`, `Space Mono`).
  * Sekcja **Treść strony:**
    1. `Hero i Premiera` (`/admin`)
    2. `Projekty` (`/admin/projekty`) — dynamiczny licznik
    3. `Koncerty` (`/admin/koncerty`) — dynamiczny licznik nadchodzących
    4. `Dyskografia` (`/admin/dyskografia`) — dynamiczny licznik albumów
    5. `Filozofia i Nauka` (`/admin/filozofia`)
    6. `Press Kit (EPK)` (`/admin/epk`)
  * Sekcja **Komunikacja i konfiguracja:**
    7. `Zapytania` (`/admin/zapytania`) — **żywy badge w terakocie `#9C644E` z liczbą nieprzeczytanych (`NOWE`) zapytań!**
    8. `Ustawienia i linki` (`/admin/ustawienia`)
  * Stopka sidebara: przycisk **`Podgląd strony ↗`** (`/` w nowej karcie), wskaźnik statusu bazy (`Supabase Online` lub `Tryb lokalny / Demo`) oraz przycisk **`Wyloguj`**.
* **Górny pasek roboczy (`#FFFFFF`, sticky):**
  * Ścieżka `EDYTOR TREŚCI / AKTYWNA SEKCJA` + czas ostatniego zapisu/publikacji.
  * Przełącznik języka edycji **`PL / EN`** (z natychmiastową zmianą edytowanych pól tekstowych oraz dyskretnym wskaźnikiem, jeśli wersja EN wymaga uzupełnienia).
  * Przyciski **`Zapisz szkic`** oraz **`Opublikuj zmiany`** (zapisuje zmiany, czyści cache `revalidatePath` i wyświetla wyraźne potwierdzenie).

### Szczegółowy zakres 8 ekranów CMS:
1. **`/admin` — Pulpit + Hero i Premiera:**
   * Pasek 3 dynamicznych metryk: *Nadchodzące koncerty*, *Albumy w dyskografii*, *Nowe zapytania* (klikalne skróty do odpowiednich zakładek).
   * Edytor Hero (`PL / EN`): etykieta nad tytułem, tytuł H1, podtytuł.
   * Edytor Wyróżnionej Premiery w Hero: wybór albumu z katalogu (lub ręczna edycja etykiety, tytułu, wydawcy, widoczności karty).
   * Manager Portretu Hero (`3:4`): podgląd obrazu, przycisk **`Wgraj nowe zdjęcie`** (prawdziwy `<input type="file" accept="image/*">`), pole podpisu (`PL / EN`), rok, przycisk przywrócenia domyślnego widoku.
2. **`/admin/projekty` — Zarządzanie projektami koncertowymi (CRUD):**
   * Karty 2×2 z przełącznikiem `Widoczny / Ukryty`, zmianą kolejności (`↑ / ↓`), modalem pełnej edycji (`PL / EN`: etykieta, tytuł, podtytuł/płyty, skład muzyków, opis) oraz przyciskiem **`+ Dodaj projekt`** i usuwaniem z potwierdzeniem.
3. **`/admin/koncerty` — Kalendarium koncertów i festiwali (CRUD):**
   * Filtry (`Wszystkie`, `Nadchodzące`, `Archiwum`, `Szkice`) + przycisk **`+ Dodaj koncert`**.
   * Pełny modal/formularz koncertu: data, godzina, miasto, miejsce/sala, szczegóły (np. adres, informacja o biletach/fortepianie), projekt, link do biletów, typ (`Nadchodzący` / `Archiwum`), status (`Opublikowany` / `Szkic`).
   * Na dole edytor paska tekstowego **„Wybrane sceny i festiwale”** (`PL / EN`).
4. **`/admin/dyskografia` — Katalog płyt (CRUD):**
   * Filtry (`Wszystkie`, `Autorskie`, `Współprace`) + **`+ Dodaj album`**.
   * Edytor albumu: tytuł, rok, wytwórnia, kategoria, skład/format, opis (`PL / EN`), link Bandcamp, link Spotify, upload okładki (`1:1`), przełącznik „Wyróżnij w Hero”, usuwanie z potwierdzeniem.
5. **`/admin/filozofia` — Filozofia, Doktorat, Warsztaty + Newsletter:**
   * Edycja tekstów sekcji Filozofia i Edukacja (`PL / EN`: nagłówek, akapit 1 – filozofia i doktorat, akapit 2 – *PIANOWORKS* i warsztaty), edycja karty Patronite (nagłówek, opis, link).
   * Dedykowana karta **Lista subskrybentów newslettera**: podgląd adresów zapisanych na stronie głównej + przycisk **`Eksportuj CSV`** oraz usuwanie wpisu.
6. **`/admin/epk` — Press Kit (EPK) i Rider:**
   * Zakładki/sekcje:
     * **Noty biograficzne:** `Krótkie PL`, `Długie PL`, `Krótkie EN`, `Długie EN` z licznikiem znaków na żywo.
     * **Rider fortepianowy (generuje stronę `/rider`!):** dynamiczna lista punktów wymagań (dodaj/edytuj/usuń punkt, `PL / EN`) + podgląd linku `/rider`.
     * **Pliki do pobrania:** upload własnego pliku `Rider PDF` (opcjonalnie) oraz zarządzanie galerią/paczką zdjęć prasowych HD z polem podpisu fotografa.
     * **Nagrody, prasa i cytaty:** edytowalna lista nagród, publikacji medialnych oraz opcjonalnych autoryzowanych cytatów prasowych.
7. **`/admin/zapytania` — Skrzynka Zapytań (Booking Inbox):**
   * Wyświetla realne zapytania wysłane z formularza na stronie głównej (w trybie demo max 1 wyraźnie oznaczony wpis `[PRZYKŁAD DEMO]` do testów).
   * Filtry statusu (`Wszystkie`, `Nowe`, `W trakcie`, `Zamknięte`) i typu (`Booking`, `Warsztaty`, `Media`, `Współpraca`).
   * Po kliknięciu zapytania: pełne szczegóły, zmiana statusu (natychmiast aktualizuje licznik w sidebarze!), pole **Notatka prywatna** z zapisem, przycisk **`Odpowiedz mailem`** (`mailto:` z wypełnionym tematem) oraz usuwanie.
8. **`/admin/ustawienia` — Ustawienia strony i linki:**
   * E-mail kontaktowy/bookingowy, miasto/kraj, wszystkie 6 linków zewnętrznych (Bandcamp, Spotify, YouTube, Instagram, Facebook, Patronite), URL Spotify Embed, metadane SEO (`title`, `description` PL/EN) oraz podgląd statusu środowiska (Supabase / Resend).
9. **`/admin/logowanie` — Ekran logowania:**
   * Elegancki, minimalistyczny formularz logowania w kolorach Trzy Wiatry (Supabase Auth: e-mail + hasło).
   * W trybie lokalnym/demo (brak kluczy Supabase) czytelna ramka informacyjna z hasłem demonstracyjnym i przyciskiem szybkiego wejścia, aby natychmiast zaprezentować CMS klientowi.

---

## 7. PLIKI INFRASTRUKTURALNE, SEO I DOKUMENTACJA

1. **`supabase/schema.sql` i `supabase/seed.sql`:**
   * Kompletny, gotowy do wklejenia w Supabase SQL Editor skrypt tworzący tabele, indeksy, triggery `updated_at`, polityki RLS (publiczny odczyt opublikowanych treści, publiczny `INSERT` dla `inquiries` i `newsletter_subscribers`, pełny zapis wyłącznie dla zalogowanego użytkownika admina) oraz konfigurację bucketu Storage `media`.
2. **`.env.example`:**
   * `NEXT_PUBLIC_SITE_URL`
   * `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
   * `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`
   * `ADMIN_DEMO_PASSWORD` (opcjonalne dla trybu lokalnego/demo)
3. **SEO i Accessibility:**
   * `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, kompletne Open Graph + `themeColor: '#9C644E'`.
   * JSON-LD (`Person` / `MusicGroup`) z prawdziwym `birthPlace: "Lublin"`, `homeLocation: "Gdańsk"`, `alumniOf`, `award` oraz `sameAs` (wszystkie 6 prawdziwych linków!).
4. **Instrukcje dla właściciela (standard Grygiel Studio):**
   * `JAK_PODMIENIC_ZDJECIA.md` — prosta instrukcja wrzucenia okładek i zdjęć.
   * `INSTRUKCJA_WDROZENIA.md` — krok po kroku: `npm run dev`, darmowy deploy na Vercel, podpięcie Supabase i Resend w 5 minut.

---

## 8. PLAN WYKONANIA W CURSORZE (7 FAZ — PRACUJ ETAPOWO!)

Realizuj projekt dokładnie w tej kolejności, pilnując czystości kodu w każdej fazie:

1. **Faza 1 — Inicjalizacja projektu i Design System „Trzy Wiatry”:**
   * Zainicjuj Next.js (App Router, TypeScript strict, Tailwind CSS v4, `lucide-react`, `framer-motion`, `zod`, `@supabase/supabase-js`, `@supabase/ssr`).
   * Wdróż dokładną paletę `#F4EFE8`, `#FFFFFF`, `#010101`, `#9C644E`, `#D39058`, `#AAA9A5`, fonty `Cormorant Garamond`, `Geist` (lub `Inter`) i `Space Mono` (`latin-ext`), zasady `overflow-x: clip` i `scroll-padding-top`.
2. **Faza 2 — Model Danych, Dual-Mode Repository (Supabase + Local Store) i SQL:**
   * Stwórz typy TypeScript, pełne prawdziwe dane startowe PL/EN (`src/data/default-content.ts`), warstwę `src/lib/cms/repository.ts` (Supabase + bezkonfiguracyjny tryb lokalny), helpery uwierzytelniania oraz `supabase/schema.sql` i `supabase/seed.sql`.
3. **Faza 3 — Komponenty współdzielone, i18n PL/EN, `<EditorialArtwork />` i API:**
   * Zbuduj `LanguageProvider`, `<EditorialArtwork />` (typograficzne okładki ECM w kolorach Trzy Wiatry, zero obcych twarzy!), endpointy API: `/api/contact`, `/api/newsletter`, `/api/cms/*` (z walidacją Zod, autoryzacją i `revalidatePath`) oraz `/api/cms/upload`.
4. **Faza 4 — Strona Publiczna (`/`), `/rider` (Print PDF) i `/polityka-prywatnosci`:**
   * Zbuduj sticky nawigację z mobile drawerem, wszystkie 8 sekcji strony głównej (w tym ciemną sekcję z prawdziwym Spotify Embedem, zakładki koncertów bez zmyślonych dat, 12 albumów z modalem, EPK z kopiowaniem bio i formularz podpięty do skrzynki CMS), stopkę oraz stronę `/rider` ze stylami `@media print`.
5. **Faza 5 — Kompletny Panel CMS (`/admin` + `/admin/logowanie`):**
   * Zbuduj ekran logowania, responsywny Shell panelu w kolorach Trzy Wiatry (sidebar + topbar z przełącznikiem PL/EN, Zapisz szkic, Opublikuj zmiany) oraz wszystkie 8 w pełni działających widoków: Pulpit/Hero, Projekty, Koncerty, Dyskografia, Filozofia/Newsletter (+ eksport CSV), EPK/Rider, Skrzynka Zapytań (z licznikiem nieprzeczytanych) i Ustawienia.
6. **Faza 6 — SEO, PWA i Dokumentacja:**
   * Dodaj `sitemap.ts`, `robots.ts`, `manifest.ts`, JSON-LD, `.env.example`, `JAK_PODMIENIC_ZDJECIA.md` oraz `INSTRUKCJA_WDROZENIA.md`.
7. **Faza 7 — Pełna Weryfikacja Produkcyjna:**
   * Uruchom `npx tsc --noEmit` oraz `npm run build` — napraw wszystkie błędy i ostrzeżenia.
   * Przetestuj pełną pętlę end-to-end: (1) edycja w `/admin` → zapis/publikacja → zmiana widoczna od razu na `/`, (2) wysłanie formularza kontaktowego na `/` → nowa wiadomość pojawia się w `/admin/zapytania` i podbija licznik w sidebarze, (3) zapis na newsletter → pojawia się w `/admin/filozofia` i eksportuje CSV, (4) przełącznik `PL/EN` na całej stronie i na `/rider`, (5) brak poziomego scrolla na mobile, brak zmyślonych danych i brak martwych linków.
   * Na koniec podaj krótką instrukcję uruchomienia lokalnego i dane dostępowe do trybu demo `/admin`.
