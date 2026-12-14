# 05. Raport z Audytu Kodu i Plan Poprawek — Dominik Kisiel (Cursor)

> **Data audytu:** 14 grudnia 2026  
> **Stan bazowy:** `npx tsc --noEmit` ✅ (0 błędów) · `npm run build` ✅ (0 błędów, 1 ostrzeżenie Next.js 16) · `npm run lint` ❌ (**16 błędów, 1 ostrzeżenie**).  
> **Ocena ogólna:** Bardzo solidny fundament architektoniczny, świetna wierność palecie **Trzy Wiatry** i zweryfikowanym danym Dominika Kisiela, ale wykryto **5 błędów krytycznych (P0)** (bezpieczeństwo, prywatność, działanie Supabase) oraz **6 istotnych błędów UX/lint (P1)**, które trzeba naprawić przed prezentacją i wdrożeniem.

---

## 1. Co wyszło ŚWIETNIE (zachowaj bez zmian!)

* **Paleta Trzy Wiatry i typografia:** `#F4EFE8`, `#FFFFFF`, `#010101`, `#9C644E`, `#D39058`, `#AAA9A5` + `Cormorant Garamond`, `Geist`, `Space Mono` (`latin-ext`), `overflow-x: clip`, `scroll-padding-top` — spójne na `/` i w `/admin`.
* **Prawdziwe dane i grafiki:** Ur. 1994 Lublin, Gdańsk, aMuz, 6 prawdziwych linków, prawdziwy Spotify Embed + Bandcamp Embed, wszystkie 7 pobranych grafik w `public/images/` poprawnie podpięte, brak zmyślonych przyszłych dat i cytatów.
* **Kompletny szkielet aplikacji:** Strona publiczna (8 sekcji), `/rider`, `/polityka-prywatnosci`, 8 podstron `/admin`, `/admin/logowanie`, `sitemap.ts`, `robots.ts`, `manifest.ts`, `schema.sql` i `seed.sql`.

---

## 2. BŁĘDY KRYTYCZNE — P0 (naprawić OBOWIĄZKOWO przed produkcją!)

### P0.1 — Wyciek prywatnych zapytań i maili z newslettera na stronie głównej `/`
* **Gdzie:** `src/app/page.tsx` + `src/components/site/HomePage.tsx`
* **Problem:** `page.tsx` pobiera cały `CmsStore` (w tym prywatne `store.inquiries` z mailami, wiadomościami i prywatnymi notatkami oraz `store.newsletter` ze wszystkimi adresami subskrybentów!) i przekazuje go jako props do klienckiego komponentu `"use client"` `HomePage`. Dane te trafiają wprost do publicznego HTML/RSC payloadu strony głównej!
* **Poprawka:**
  1. Dodać w `src/lib/cms/repository.ts` funkcję `getPublicStore()` zwracającą nowy typ `PublicCmsStore` zawierający **wyłącznie**: `settings`, `projects` (`is_visible === true`), `concerts` (`status === "published"`), `albums` — **bez `inquiries` i `newsletter`**.
  2. Użyć `getPublicStore()` w `src/app/page.tsx`, `src/app/rider/page.tsx` oraz `src/app/api/public/store/route.ts`.

### P0.2 — Usuwanie projektów, koncertów i albumów NIE działa w Supabase (oraz cichy fallback przy błędzie zapisu)
* **Gdzie:** `src/lib/cms/repository.ts` (linie 189–275)
* **Problem:**
  * `deleteProject`, `deleteConcert`, `deleteAlbum` wywołują jedynie `saveProjects(filtered)`, które w Supabase robi pętlę `.upsert(p)` — **nigdy nie wywołuje `.delete().eq("id", id)`!** Usunięty rekord nigdy nie znika z bazy PostgreSQL.
  * Przy błędzie zapisu w Supabase funkcje po cichu wpadają w `catch` i zapisują do lokalnego pliku, zwracając HTTP `200 OK` zamiast błędu.
* **Poprawka:**
  * W `deleteProject`, `deleteConcert`, `deleteAlbum` dodać realne `await supabase.from("...").delete().eq("id", id)` gdy `isSupabaseConfigured()`, a potem `revalidatePublic()`.
  * W `saveProjects` / `saveConcerts` / `saveAlbums` wykonać batch `upsert` i zgłaszać błąd (nie maskować go lokalnym zapisem, gdy Supabase jest skonfigurowany).

### P0.3 — Formularz kontaktowy i newsletter psują się na Supabase przez RLS (`.insert().select()`)
* **Gdzie:** `src/lib/cms/repository.ts` (linie 285–308, 352–372) vs `supabase/schema.sql` (linie 152–161)
* **Problem:** Anonimowy odwiedzający nie ma prawa `SELECT` na tabelach `inquiries` i `newsletter_subscribers` (i słusznie!), ale `repository.ts` wywołuje `.insert(...).select().single()` z kluczem `anon`. PostgreSQL odrzuca `.select()` błędem RLS, co powoduje cichy fallback do pamięci lokalnej na Vercel (utrata danych!).
* **Poprawka:** Dodać serwerowego klienta `createAdminClient()` (z `SUPABASE_SERVICE_ROLE_KEY`, używanego wyłącznie po stronie serwera) do publicznych operacji `createInquiry` i `subscribeNewsletter` — ALBO wykonywać `insert` bez `.select().single()` i zwracać obiekt złożony po stronie serwera (przy zachowaniu wykrywania duplikatu `23505` dla newslettera).

### P0.4 — `/api/cms/upload` nie wysyła plików do Supabase Storage i przepuszcza niebezpieczne rozszerzenia
* **Gdzie:** `src/app/api/cms/upload/route.ts` + `src/components/EditorialArtwork.tsx`
* **Problem:**
  1. Plik w ogóle nie korzysta z bucketu `media` w Supabase Storage (na Vercel zawsze wpada w fallback `data:...;base64,...`, pompując megabajty do JSON-a/bazy).
  2. Brak białej listy typów MIME/rozszerzeń — `safeExt` przepuszcza np. `.html`, `.svg`, `.js` (ryzyko XSS).
  3. `EditorialArtwork.tsx` nie przekazuje `unoptimized={src.startsWith("data:")}` do `next/image`, więc w trybie fallbacku obraz się nie wyświetli.
* **Poprawka:**
  1. Dodać ścisłą białą listę rozszerzeń i typów MIME: obrazy (`jpg`, `jpeg`, `png`, `webp`) + dokumenty EPK (`pdf`, `zip`).
  2. Gdy `isSupabaseConfigured()` → uploadować plik do Supabase Storage (`supabase.storage.from("media").upload(...)`) i zwracać `getPublicUrl()`.
  3. W `EditorialArtwork.tsx` dodać `unoptimized={src!.startsWith("data:")}` (lub użyć standardowego `<img>` dla `data:` URL-i).

### P0.5 — Open Redirect w parametrze `?next=` przy logowaniu
* **Gdzie:** `src/app/admin/logowanie/LoginForm.tsx` (linia 16)
* **Problem:** `const next = search.get("next") || "/admin"` nie sprawdza, czy ścieżka jest lokalna.
* **Poprawka:** Zwalidować: `const rawNext = search.get("next") || "/admin"; const next = rawNext.startsWith("/admin") && !rawNext.startsWith("//") ? rawNext : "/admin";`.

---

## 3. WAŻNE BŁĘDY FUNKCJONALNE, UX I LINT — P1

### P1.1 — `npm run lint` zgłasza 16 błędów ESLint (React 19 Compiler)
* **Gdzie:** `src/components/site/SiteNav.tsx` (`LangBtn` zadeklarowany wewnątrz renderu → `react-hooks/static-components`) oraz 8 stron w `src/app/admin/*` (`setState` bezpośrednio wewnątrz `useEffect` → `react-hooks/set-state-in-effect`).
* **Poprawka:**
  * W `SiteNav.tsx` wynieść `LangBtn` poza funkcję `SiteNav` (przekazując `lang` i `setLang` jako propsy).
  * W podstronach `/admin/*` zamiast `useEffect(() => { if (data) setLocal(data); }, [data])` zastosować wzorzec sub-komponentu z `key={data.settings.updated_at}` (lub inicjalizację stanu w osobnym formularzu renderowanym po załadowaniu `data`) — wtedy `npm run lint` przejdzie z **0 błędami**.

### P1.2 — „Zapytaj o ten skład” i „Zaproś na warsztaty” nie wypełniają formularza kontaktowego!
* **Gdzie:** `src/components/site/ProjectsSection.tsx`, `src/components/site/EducationSection.tsx`, `src/components/site/ContactSection.tsx`
* **Problem:** `ProjectsSection` wysyła `window.dispatchEvent(new CustomEvent("dk:contact-intent", ...))`, ale `ContactSection` **w ogóle nie ma `addEventListener("dk:contact-intent")`!** A link „Zaproś na warsztaty” w `EducationSection` nie wysyła żadnego zdarzenia.
* **Poprawka:**
  * Dodać w `ContactSection.tsx` nasłuch `window.addEventListener("dk:contact-intent", ...)` aktualizujący `intent`, `projectName` i resetujący `success`.
  * W `EducationSection.tsx` zmienić przycisk „Zaproś na warsztaty” tak, by wysyłał `dk:contact-intent` z `{ intent: "workshops", project: "Warsztaty PIANOWORKS / Masterclass" }` i płynnie przewijał do `#kontakt`.

### P1.3 — Fałszywe daty noworoczne `01.01.2018` / `01.01.2019` / `01.01.2024` w archiwum koncertów
* **Gdzie:** `src/data/default-content.ts` (linie 258–315) + `src/components/site/ConcertsSection.tsx` + `supabase/seed.sql`
* **Problem:** 5 wpisów archiwalnych ma placeholderową datę `YYYY-01-01`, co na stronie wyświetla się jako `01.01.2018` przy 3 różnych festiwalach (jakby wszystkie odbyły się 1 stycznia!).
* **Poprawka:** Dla wpisów archiwalnych, gdzie znany jest tylko rok (albo wieloletnia obecność), wyświetlać sam rok (np. `2018`, `2019`, `2024–2025` — poprzez obsługę `YYYY` lub `YYYY-01-01` dla `kind === "archive"` w `formatEventDate`, albo osobne pole `date_label`), zostawiając pełną datę **`22.11.2025`** dla Kalisza (52. MFPJ).

### P1.4 — Ogromna pusta czarna luka pod odtwarzaczem Bandcamp w `#odsluch`
* **Gdzie:** `src/lib/site/embeds.ts` + `src/components/site/ListeningSection.tsx`
* **Problem:** `bandcampEmbedUrl` generuje pasek `tracklist=false` (120 px wysokości), ale `ListeningSection.tsx` wkłada go w iframe `height="442"` / `min-h-[352px]`, zostawiając ~300 px czarnej pustki.
* **Poprawka:** Dodać parametr `tracklist?: boolean` do `bandcampEmbedUrl`:
  * w `ListeningSection.tsx` użyć `tracklist=true` + `height="352"` (wyrównane idealnie ze Spotify i z widoczną tracklistą *Live in Kalisz*!),
  * w modalu `DiscographySection.tsx` zostawić `tracklist=false` + `height="120"`.

### P1.5 — Wyciek wewnętrznej notatki „Premiera w Hero.” w publicznym opisie płyty
* **Gdzie:** `src/data/default-content.ts` (linie 336, 338) + `supabase/seed.sql`
* **Problem:** Opis albumu *Live in Kalisz, Pieśni – vol. II* kończy się tekstem `Premiera w Hero.` / `Featured in Hero.` — to była notatka z promptu dla CMS, nie zdanie dla słuchacza!
* **Poprawka:** Usunąć `Premiera w Hero.` / `Featured in Hero.` z opisu płyty.

### P1.6 — `/rider` jest statyczny (`○ /rider`) i brakuje mu przełącznika PL/EN oraz sekcji składów
* **Gdzie:** `src/app/rider/page.tsx` + `src/components/site/RiderView.tsx`
* **Poprawka:**
  * Dodać `export const dynamic = "force-dynamic";` w `src/app/rider/page.tsx` i przekazać również widoczne `projects`.
  * Dodać na górnej belce `/rider` (`.no-print`) przełącznik `PL / EN` obok przycisku „Drukuj / Zapisz jako PDF”.
  * Dodać w dokumencie A4 zwięzłą sekcję **Składy koncertowe / Concert ensembles** (z `projects`).

---

## 4. DOPRACOWANIE PRODUKCYJNE I SEO — P2

1. **JSON-LD (`Person` / `MusicGroup`):** Dodać w `src/app/page.tsx` (lub `layout.tsx`) skrypt `<script type="application/ld+json">` z polami `name`, `birthPlace: "Lublin"`, `homeLocation: "Gdańsk"`, `alumniOf`, `award` (Fryderyk) i `sameAs` (wszystkie 6 prawdziwych linków).
2. **Układ dwukolumnowy sekcji `#kontakt`:** Rozszerzyć `ContactSection.tsx` na układ 2-kolumnowy (`lg:grid-cols-[1.2fr_0.8fr]`), dodając po prawej estetyczną kartę z bezpośrednim e-mailem, lokalizacją (Gdańsk) i 6 oficjalnymi linkami (Bandcamp, Spotify, YouTube, Instagram, Facebook, Patronite), aby nie było pustej prawej połowy ekranu na desktopie.
3. **Klasa `group` na karcie płyty w `DiscographySection.tsx`:** Dodać `group` do `<article className="editorial-card group ...">`, żeby `group-hover:scale-[1.03]` na okładce faktycznie działało.
4. **Podgląd punktów Ridera w sekcji `#epk`:** Wyświetlić 3–4 najważniejsze punkty z `settings.rider_items` bezpośrednio w sekcji `#epk` nad przyciskiem „Otwórz Rider PDF”.
5. **Naprawa `.gitignore`:** Usunąć zduplikowane linie 49–50 (`.vercel` i `.env*`), ponieważ `.env*` na końcu pliku nadpisuje wcześniejsze `!.env.example`.
6. **Migracja `src/middleware.ts` → `src/proxy.ts` (Next.js 16.5):** Zmienić nazwę pliku i eksportu na `proxy`, żeby usunąć ostrzeżenie deprecacji podczas `npm run build`.
7. **Bezpieczniejszy `viewport` w `src/components/site/motion.tsx`:** Zmienić `margin: "-8% 0px -8% 0px"` na `amount: "some"` (lub `margin: "0px 0px -20px 0px"`), żeby na niskich ekranach żadna wyższa sekcja nie pozostała ukryta.

---

## 5. GOTOWY PROMPT NAPRAWCZY DO WKLEJENIA W CURSORZE

```text
Przeczytaj dokładnie @docs/05_AUDYT_I_POPRAWKI_CURSOR.md i wdróż po kolei wszystkie poprawki z sekcji P0 (krytyczne), P1 (funkcjonalne i ESLint) oraz P2 (SEO i dopracowanie).

Kolejność pracy:
1. Najpierw wszystkie 5 punktów P0 (getPublicStore() bez wycieku inquiries/newsletter na /, prawdziwe .delete() w Supabase + brak cichego maskowania błędów, poprawka RLS insert w createInquiry/subscribeNewsletter, Supabase Storage + biała lista MIME w /api/cms/upload + obsługa data: w EditorialArtwork, walidacja ?next= w LoginForm).
2. Następnie wszystkie 6 punktów P1 (naprawa wszystkich 16 błędów ESLint żeby `npm run lint` przeszedł z 0 błędami, podpięcie eventu dk:contact-intent w ContactSection + EducationSection, poprawa wyświetlania samych lat w archiwum koncertów zamiast 01.01.2018, wyrównanie Bandcamp embeda z tracklist=true w ListeningSection, usunięcie „Premiera w Hero.” z opisu płyty, dynamiczny /rider + przełącznik PL/EN + sekcja składów).
3. Na koniec wszystkie 7 punktów P2 (JSON-LD Person/MusicGroup, 2-kolumnowa sekcja #kontakt z linkami, klasa group w DiscographySection, skrót punktów ridera w #epk, porządek w .gitignore, migracja middleware.ts -> proxy.ts dla Next.js 16, bezpieczny viewport w motion.tsx).

Po zakończeniu uruchom `npx tsc --noEmit`, `npm run lint` oraz `npm run build` — wszystkie trzy muszą zakończyć się kodem 0 i bez ostrzeżeń. Wypisz zwięzłe podsumowanie zmian.
```
