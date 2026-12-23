# Jak podmienić zdjęcia i okładki — Dominik Kisiel

Materiały startowe są już w `public/images/` (portret Hero + 6 okładek z Bandcamp). Poniżej lista nazw i sposób wymiany.

## 1. Pliki lokalne (prototyp / demo)

| Zastosowanie | Ścieżka |
| :--- | :--- |
| Portret Hero | `public/images/dominik-hero.jpg` |
| Live in Kalisz, Pieśni vol. II | `public/images/albums/live-in-kalisz-vol-2.jpg` |
| Pulse of Awareness | `public/images/albums/pulse-of-awareness.jpg` |
| Pieśni / Hymns | `public/images/albums/piesni-hymns.jpg` |
| Late Summer | `public/images/albums/late-summer.jpg` |
| STOP | `public/images/albums/stop.jpg` |
| Exploration | `public/images/albums/exploration.jpg` |

Opcjonalnie dodaj `public/images/dominik-philosophy.jpg` na sekcję edukacji.

**Kadrowanie Hero:** oryginalne zdjęcie jest niemal kwadratowe — w Hero używamy `object-cover object-center` w ramie `aspect-[4/5]` / `aspect-[4/4]`, żeby nie ucinać dłoni nad strunami.

## 2. Przez Panel CMS (zalecane)

1. Zaloguj się na `/admin/logowanie` (tryb demo działa tylko lokalnie, hasło z `ADMIN_DEMO_PASSWORD` w `.env.local`).
2. **Hero / portret:** `/admin` → „Wgraj nowe zdjęcie” (proporcje ~3:4 lub 4:5).
3. **Okładki albumów:** `/admin/dyskografia` → edycja albumu → upload `1:1`.
4. **Rider PDF / paczka zdjęć:** `/admin/epk` → sekcja plików.
5. Kliknij **Opublikuj zmiany** — strona `/` i `/rider` odświeżą się automatycznie (`revalidatePath`).

Albumy bez okładki renderują komponent `<EditorialArtwork />` (typograficzna okładka ECM w palecie Trzy Wiatry) — nigdy losowych twarzy ze stocka.

## 3. Produkcja (Supabase Storage)

Po podpięciu Supabase uploady trafiają do bucketa `media` (patrz `supabase/schema.sql`). Publiczne URL-e zapisują się w CMS i są używane na stronie.

## 4. Źródła oficjalne

- Bandcamp: https://dominikkisiel.bandcamp.com  
- Przed startem domeny potwierdź z artystą finalne zdjęcia HD i nazwiska fotografów do podpisów.
