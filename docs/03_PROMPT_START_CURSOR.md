# Prompt Startowy do Cursora (Kopiuj i wklej)

> **Jak zacząć w 30 sekund:**
> 1. Skopiuj cały ten folder (wraz z `.cursorrules`, folderem `.cursor/rules/` oraz plikami `01_...` i `02_...`) do swojego katalogu projektowego w Cursorze (np. `Desktop\projekty cursor\DominikKisiel`) **ALBO** otwórz bezpośrednio ten folder w Cursorze.
> 2. Otwórz panel **Agent / Composer** (zalecany model: Claude Sonnet / Opus lub Gemini Pro).
> 3. Wklej **Prompt 1 (Start pełny)** poniżej — albo jeśli wolisz budować spokojnie po 1–2 fazy naraz (mniejsze zużycie kontekstu i pełna kontrola), użyj wariantu **Krok po kroku**.

---

## Opcja A — Jeden prompt startowy (buduje całość od razu, faza po fazie)

```text
Przeczytaj dokładnie @docs/02_MASTER_PROMPT_CURSOR.md, @docs/04_MEDIA_I_LINKI_ZWERYFIKOWANE.md (oraz wszystkie reguły w @.cursorrules i @.cursor/rules/).

WAŻNE: W folderze `public/images/` są już gotowe, prawdziwe zdjęcia i okładki płyt Dominika Kisiela (`dominik-hero.jpg` oraz 6 okładek w `public/images/albums/`) — użyj ich od razu w projekcie, razem z dokładnymi URL-ami albumów Bandcamp i prawdziwymi embedami Spotify + Bandcamp z @docs/04_MEDIA_I_LINKI_ZWERYFIKOWANE.md!

Zrealizuj cały projekt dla Dominika Kisiela od zera w katalogu głównym (nie usuwaj plików dokumentacji i .cursorrules / .cursor/rules):
1. Oficjalna dwujęzyczna strona artystyczna PL/EN (/) w dokładnej palecie kolorów z projektu Trzy Wiatry (#F4EFE8, #FFFFFF, #010101, #9C644E, #D39058, #AAA9A5).
2. Dedykowana strona techniczna /rider gotowa do druku / zapisu PDF (@media print) oraz /polityka-prywatnosci.
3. Kompletny, w pełni działający Panel CMS (/admin + /admin/logowanie, PWA) z 8 modułami (Hero i Premiera, Projekty, Koncerty, Dyskografia, Filozofia i Newsletter z eksportem CSV, Press Kit EPK/Rider, Skrzynka Zapytań Booking Inbox z licznikiem nieprzeczytanych, Ustawienia i linki).
4. Dual-Mode Repository: pełny schemat supabase/schema.sql + supabase/seed.sql + Storage/Auth/Resend na produkcję ORAZ bezkonfiguracyjny tryb lokalny/demo, żeby po `npm run dev` wszystko (edycja, publikacja, upload zdjęć, formularz kontaktowy -> skrzynka w /admin) działało od pierwszej sekundy.
5. 100% zweryfikowanych danych Dominika Kisiela (ur. 1994 Lublin, Gdańsk, prawdziwe 6 linków, prawdziwy Spotify Embed, brak zmyślonych przyszłych dat koncertów, brak zmyślonych cytatów prasowych, komponent <EditorialArtwork /> bez obcych twarzy ze stocka + JAK_PODMIENIC_ZDJECIA.md + INSTRUKCJA_WDROZENIA.md).

Realizuj po kolei wszystkie 7 faz z @docs/02_MASTER_PROMPT_CURSOR.md. Na końcu uruchom `npx tsc --noEmit` oraz `npm run build`, napraw ewentualne błędy i podaj krótkie podsumowanie uruchomienia oraz hasło do lokalnego trybu demo /admin.
```

---

## Opcja B — Budowa w 3 czystych falach (jeśli chcesz kontrolować każdy etap)

**Fala 1 (Fundament, baza, API i dane):**
```text
Przeczytaj @docs/02_MASTER_PROMPT_CURSOR.md i wykonaj wyłącznie Fazy 1, 2 i 3 (inicjalizacja Next.js + Design System Trzy Wiatry + Dual-Mode Repository Supabase/Local + supabase/schema.sql & seed.sql + LanguageProvider PL/EN + EditorialArtwork + wszystkie endpointy API). Zweryfikuj `npx tsc --noEmit`.
```

**Fala 2 (Strona publiczna `/` + `/rider` PDF + SEO):**
```text
Wykonaj teraz Fazę 4 z @docs/02_MASTER_PROMPT_CURSOR.md: zbuduj kompletną stronę publiczną (/) ze wszystkimi 8 sekcjami zasilanymi z CMS, sticky nawigację z mobile drawerem, prawdziwy Spotify Embed, modal dyskografii, formularz zapisujący do skrzynki CMS, podstronę /rider ze stylami @media print oraz /polityka-prywatnosci. Zweryfikuj `npm run build`.
```

**Fala 3 (Pełny Panel CMS `/admin` + PWA + Dokumentacja + Testy):**
```text
Wykonaj teraz Fazy 5, 6 i 7 z @docs/02_MASTER_PROMPT_CURSOR.md: zbuduj ekran /admin/logowanie, responsywny Shell panelu /admin w kolorach Trzy Wiatry oraz wszystkie 8 w pełni działających modułów CRUD (w tym upload zdjęć, eksport CSV newslettera i Skrzynkę Zapytań z licznikiem), dodaj SEO/PWA (sitemap, robots, manifest, JSON-LD), napisz JAK_PODMIENIC_ZDJECIA.md oraz INSTRUKCJA_WDROZENIA.md, a na koniec przejdź pełną weryfikację `npx tsc --noEmit` i `npm run build`.
```

