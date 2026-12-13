"use client";

import { ExternalLink, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { EditorialArtwork } from "@/components/EditorialArtwork";
import { pickLocalized, useLanguage } from "@/components/i18n/LanguageProvider";
import type { Album, AlbumCategory } from "@/lib/cms/types";
import { bandcampAlbumEmbedUrl } from "@/lib/site/embeds";

type Filter = "all" | AlbumCategory;

type DiscographySectionProps = {
  albums: Album[];
};

export function DiscographySection({ albums }: DiscographySectionProps) {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Album | null>(null);

  const sorted = useMemo(
    () => [...albums].sort((a, b) => a.sort_order - b.sort_order),
    [albums],
  );

  const filtered = useMemo(() => {
    if (filter === "all") return sorted;
    return sorted.filter((a) => a.category === filter);
  }, [filter, sorted]);

  const closeModal = useCallback(() => setSelected(null), []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected, closeModal]);

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: t.discography.all },
    { id: "autorskie", label: t.discography.own },
    { id: "wspolprace", label: t.discography.collab },
  ];

  return (
    <section id="dyskografia" className="border-b border-[var(--obramowanie)] bg-[var(--papier)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <h2 className="font-serif text-3xl font-medium sm:text-4xl">{t.discography.title}</h2>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={t.discography.title}>
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`focus-ring rounded-sm border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                filter === f.id
                  ? "border-[var(--czerwony)] bg-[var(--czerwony)] text-white"
                  : "border-[var(--obramowanie)] bg-[var(--bialy)] text-[var(--tekst-pomocniczy)] hover:border-[var(--czerwony)]"
              }`}
              aria-pressed={filter === f.id}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((album) => (
            <li key={album.id}>
              <article className="flex h-full flex-col rounded-sm border border-[var(--obramowanie)] bg-[var(--bialy)]">
                <EditorialArtwork
                  src={album.cover_url}
                  title={album.title}
                  subtitle={album.ensemble}
                  year={album.year}
                  label={album.label}
                  aspect="square"
                  className="rounded-none border-0 border-b border-[var(--obramowanie)]"
                />
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-serif text-lg leading-snug">{album.title}</h3>
                  <p className="mt-1 font-mono text-[11px] text-[var(--tekst-pomocniczy)]">
                    {[album.year, album.label].filter(Boolean).join(" · ")}
                  </p>
                  <p className="mt-2 text-sm text-[var(--tekst-pomocniczy)]">{album.ensemble}</p>
                  <button
                    type="button"
                    onClick={() => setSelected(album)}
                    className="focus-ring mt-4 self-start font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--czerwony)] hover:underline"
                  >
                    {t.discography.details}
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      {selected ? (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-[var(--czarny)]/50 p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="album-modal-title"
        >
          <button
            type="button"
            className="absolute inset-0"
            onClick={closeModal}
            aria-label={t.discography.close}
          />
          <div className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-sm border border-[var(--obramowanie)] bg-[var(--bialy)] sm:rounded-sm">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--obramowanie)] p-4">
              <div>
                <h3 id="album-modal-title" className="font-serif text-xl">
                  {selected.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[var(--tekst-pomocniczy)]">
                  {selected.ensemble}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="focus-ring inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[var(--obramowanie)]"
                aria-label={t.discography.close}
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <div className="space-y-4 p-4">
              <EditorialArtwork
                src={selected.cover_url}
                title={selected.title}
                subtitle={selected.ensemble}
                year={selected.year}
                aspect="square"
              />
              <p className="text-sm leading-relaxed text-[var(--tekst-pomocniczy)]">
                {pickLocalized(lang, selected.description_pl, selected.description_en)}
              </p>
              {selected.bandcamp_album_id ? (
                <iframe
                  title={`Bandcamp — ${selected.title}`}
                  src={bandcampAlbumEmbedUrl(selected.bandcamp_album_id)}
                  seamless
                  width="100%"
                  height="120"
                  loading="lazy"
                  className="block w-full border-0 bg-transparent"
                />
              ) : null}
              <div className="flex flex-wrap gap-3 pt-2">
                {selected.spotify_url ? (
                  <a
                    href={selected.spotify_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--czerwony)]"
                  >
                    Spotify
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                ) : null}
                {selected.bandcamp_url ? (
                  <a
                    href={selected.bandcamp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--czerwony)]"
                  >
                    Bandcamp
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}