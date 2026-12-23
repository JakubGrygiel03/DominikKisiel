# Instrukcja wdrożenia — Dominik Kisiel (strona + Studio CMS)

## Szybki start (tryb lokalny / demo — 0 konfiguracji)

```bash
npm install
npm run dev
```

- Strona: http://localhost:3000  
- Panel CMS: http://localhost:3000/admin/logowanie  
- **Hasło demo:** wyłącznie z `ADMIN_DEMO_PASSWORD` w `.env.local` (tylko tryb lokalny; na produkcji logowanie demo jest wyłączone)

W trybie demo dane zapisują się w `.local-cms-data/cms-store.json`. Upload plików → `public/uploads/`.

## Produkcja na Vercel (0 zł/mies. na free tier)

1. Wrzuć repozytorium na GitHub / Git i podepnij do [Vercel](https://vercel.com).
2. Utwórz projekt [Supabase](https://supabase.com) → SQL Editor → wklej kolejno:
   - `supabase/schema.sql`
   - `supabase/seed.sql`
3. W Supabase Auth utwórz użytkownika admina (e-mail + hasło).
4. W Vercel → Environment Variables (skopiuj z `.env.example`):

```
NEXT_PUBLIC_SITE_URL=https://kisieldominik.pl
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
RESEND_API_KEY=...          # opcjonalnie
CONTACT_FROM_EMAIL=...
CONTACT_TO_EMAIL=booking@kisieldominik.pl
```

5. Redeploy. Po ustawieniu kluczy Supabase aplikacja przełącza się z trybu demo na produkcję (Auth + PostgreSQL + Storage).

## Resend (opcjonalnie)

Formularz kontaktowy **zawsze** zapisuje zapytanie do `/admin/zapytania`. Resend tylko wysyła powiadomienie e-mail.

## Checklist przed oddaniem artyście

- [ ] Potwierdzony e-mail bookingowy
- [ ] Zdjęcia HD + podpisy fotografów
- [ ] Brak zmyślonych dat nadchodzących koncertów
- [ ] Test PL/EN na `/` i `/rider`
- [ ] Test: formularz → skrzynka CMS; newsletter → CSV w `/admin/filozofia`
- [ ] `npx tsc --noEmit` i `npm run build` bez błędów
