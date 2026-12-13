# 04. Zweryfikowane Zdjęcia, Okładki i Bezpośrednie Linki (GOTOWE W `public/images/`)

Wszystkie poniższe pliki graficzne zostały już pobrane z oficjalnego profilu Bandcamp Dominika Kisiela (`https://dominikkisiel.bandcamp.com`) i **znajdują się fizycznie w folderze `public/images/`** — użyj ich od razu jako domyślnych zasobów w kodzie i bazie CMS!

> **Uwaga prawna (dla wdrożenia produkcyjnego):** Materiały pochodzą z oficjalnego profilu Bandcamp artysty na potrzeby prototypu/prezentacji dla samego Dominika Kisiela. Przed oficjalnym uruchomieniem domeny docelowej potwierdź z artystą finalne zdjęcia prasowe HD oraz nazwiska fotografów do podpisów.

---

## 1. Portret główny (Hero) — GOTOWY PLIK
* **Ścieżka:** `/images/dominik-hero.jpg`
* **Opis:** Oryginalna, czarno-biała/sepiowa fotografia Dominika Kisiela przy otwartym fortepianie koncertowym (preparacja strun prawą ręką, lewa na klawiaturze) — idealnie koresponduje z ciepłą paletą Trzy Wiatry (`#F4EFE8`, `#010101`, `#9C644E`, `#D39058`).
* **Uwaga kadrowania:** Zdjęcie ma kadr niemal kwadratowy/lekko poziomy (`~1200×1080`), więc w Hero użyj `object-cover object-center` w ramie `aspect-[4/4]` lub `aspect-[4/5]` (NIE obcinaj dłoni nad strunami!).

---

## 2. Okładki płyt — GOTOWE PLIKI + Bezpośrednie URL-e Bandcamp i ID odtwarzaczy

| Album | Plik w `public/images/albums/` | Bezpośredni link Bandcamp | Bandcamp `album_id` (Embed Player!) |
| :--- | :--- | :--- | :--- |
| **Live in Kalisz, Pieśni vol. II** *(2026, Vibrant Records — Premiera w Hero!)* | `/images/albums/live-in-kalisz-vol-2.jpg` | `https://dominikkisiel.bandcamp.com/album/live-in-kalisz-pie-ni-vol-ii` | `1949714841` |
| **Pulse of Awareness** *(Vibrant Records — Dominik Kisiel Quartet)* | `/images/albums/pulse-of-awareness.jpg` | `https://dominikkisiel.bandcamp.com/album/pulse-of-awareness` | `2375724079` |
| **Pieśni / Hymns** *(2024, Vibrant Records — Solo Piano)* | `/images/albums/piesni-hymns.jpg` | `https://dominikkisiel.bandcamp.com/album/pie-ni-hymns` | `1072816658` |
| **Late Summer** *(Dominik Kisiel & Krzysztof Pawłocki)* | `/images/albums/late-summer.jpg` | `https://dominikkisiel.bandcamp.com/album/late-summer` | `2112272732` |
| **STOP** *(2021, Alpaka Records — Solo Piano, AR015)* | `/images/albums/stop.jpg` | `https://dominikkisiel.bandcamp.com/album/stop` | `1348432884` |
| **Exploration** *(2018, Alpaka Records — Nominacja Fryderyk 2019)* | `/images/albums/exploration.jpg` | `https://dominikkisiel.bandcamp.com/album/exploration-2` | `3414421592` |

### Prawdziwy Bandcamp Embedded Player (dopasowany do kolorów Trzy Wiatry!)
W sekcji Odsłuchu (`#odsluch`) lub w modalu szczegółów albumu możesz osadzić **prawdziwy odtwarzacz Bandcamp** obok Spotify Embeda:
```html
<!-- Przykład dla Live in Kalisz, Pieśni vol. II (linkcol=9c644e = terakota Trzy Wiatry!) -->
<iframe
  style="border: 0; width: 100%; height: 120px;"
  src="https://bandcamp.com/EmbeddedPlayer/album=1949714841/size=large/bgcol=151513/linkcol=d39058/tracklist=false/artwork=small/transparent=true/"
  seamless
  loading="lazy"
  title="Dominik Kisiel — Live in Kalisz, Pieśni vol. II (Bandcamp)"
/>
```

---

## 3. Pozostałe zweryfikowane albumy (renderowane przez `<EditorialArtwork />` do czasu wgrania okładek w `/admin/dyskografia`)
* **Zero Waste** — *Szymon Zawodny Quintet* (wyd. **Soliton**, **Laureat Nagrody Fryderyk 2025** w kategorii *Fonograficzny Debiut Roku – Jazz*; skład: Szymon Zawodny, Szymon Kowalik, Dominik Kisiel, Konrad Żołnierek / Michał Bąk, Mikołaj Stańko).
* **Delta Scuti** — `2021`, *Dominik Bukowski & Dominik Kisiel* (wyd. **Go North Records**; wibrafon, fortepian, Fender Rhodes; inspirowany pulsującymi gwiazdami zmiennymi typu Delta Scuti).
* **Live at Radio Katowice** — `2018`, *Dominik Kisiel Exploration Quartet* (Polskie Radio Katowice).
* **In Search of Waves** — `2022`, *Húrra*.
* **Cassubia – Live At Sfinks 700** — `2018`, *Jakub Klemensiewicz & Dominik Kisiel*.
* **Tryptyk Biłgorajski** — *Magda Kuraś Quintet*.

---

## 4. Oficjalny angielski opis artysty (z Bandcamp — jako autentyczny punkt odniesienia dla wersji EN)
> *"Pianist Improviser / Seeker of Vibration. Improvisation is the most important part here as music therapy, soul liberation and connection to the universe. Music — telling stories, flows in an uninterrupted stream and takes participants on an amazing journey that goes beyond the everyday perception of the world and experiencing reality."*
