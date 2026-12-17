"use client";

import { ExternalLink, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { EditorialArtwork } from "@/components/EditorialArtwork";
import { pickLocalized, useLanguage } from "@/components/i18n/LanguageProvider";
import type { Album, AlbumCategory } from "@/lib/cms/types";
import { bandcampAlbumEmbedUrl } from "@/lib/site/embeds";
import { Reveal, Stagger, StaggerItem } from "./motion";

type Filter = "all" | AlbumCategory | "vibrant";

type DiscographySectionProps = {
  albums: Album[];
};

const MOBILE_PREVIEW = 4;
const DESKTOP_PREVIEW = 6;

function isVibrantAlbum(album: Album): boolean {
  if (typeof album.is_vibrant_records === "boolean") return album.is_vibrant_records;
  return /vibrant\s*records/i.test(album.label || "");
}

export function DiscographySection({ albums }: DiscographySectionProps) {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Album | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [isPhone, setIsPhone] = useState(false);

  const sorted = useMemo(
    () => [...albums].sort((a, b) => a.sort_order - b.sort_order),
    [albums],
  );

  const filtered = useMemo(() => {
    if (filter === "all") return sorted;
    if (filter === "vibrant") return sorted.filter(isVibrantAlbum);
    return sorted.filter((a) => a.category === filter);
  }, [filter, sorted]);

  const previewLimit = isPhone ? MOBILE_PREVIEW : DESKTOP_PREVIEW;

  const visible = useMemo(() => {
    if (expanded) return filtered;
    return filtered.slice(0, previewLimit);
  }, [expanded, filtered, previewLimit]);

  const canToggle = filtered.length > previewLimit;

  const closeModal = useCallback(() => setSelected(null), []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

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
    { id: "vibrant", label: t.discography.vibrant },
  ];

  const selectedBandcampEmbed = selected?.bandcamp_album_id
    ? bandcampAlbumEmbedUrl(selected.bandcamp_album_id, false)
    : null;

  return (
    <section id="dyskografia" className="border-b border-[var(--obramowanie)] bg-[var(--bialy)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <p className="section-eyebrow">{lang === "pl" ? "Katalog" : "Catalog"}</p>
          <h2 className="section-title mt-3 text-3xl sm:text-4xl lg:text-5xl">{t.discography.title}</h2>
          <div className="hairline mt-5 max-w-md" />
        </Reveal>

        <Reveal className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t.discography.title} delay={0.08}>
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFilter(f.id);
                setExpanded(false);
              }}
              className={`focus-ring border px-3 py-1.5 font-mono text-[12px] font-bold uppercase tracking-[0.08em] transition-colors ${
                filter === f.id
                  ? "border-[var(--czerwony)] bg-[var(--czerwony)] text-white"
                  : "border-[var(--obramowanie)] bg-[var(--bialy)] text-[var(--czarny)] hover:border-[var(--czerwony)]"
              }`}
              aria-pressed={filter === f.id}
            >
              {f.label}
            </button>
          ))}
        </Reveal>

        {filter === "vibrant" ? (
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--tekst-pomocniczy)]">
            {t.discography.vibrantHint}
          </p>
        ) : null}

        {filtered.length === 0 ? (
          <p className="mt-8 text-sm text-[var(--tekst-pomocniczy)]" role="status">
            {t.discography.emptyFilter}
          </p>
        ) : (
          <Stagger
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            delay={0.05}
            staggerChildren={0.04}
            mode="animate"
          >
            {visible.map((album) => (
              <StaggerItem key={album.id}>
                <article className="editorial-card group flex h-full flex-col overflow-hidden">
                  <div className="relative overflow-hidden">
                    <EditorialArtwork
                      src={album.cover_url}
                      title={album.title}
                      subtitle={album.ensemble}
                      year={album.year}
                      label={album.label}
                      aspect="square"
                      className="rounded-none border-0 border-b border-[var(--obramowanie)] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    {isVibrantAlbum(album) ? (
                      <span className="absolute left-3 top-3 bg-[var(--czerwony)] px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-white">
                        Vibrant Records
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="font-serif text-lg font-medium leading-snug text-[var(--czarny)]">
                      {album.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-[var(--tekst-pomocniczy)]">
                      {[album.year, album.label].filter(Boolean).join(" · ")}
                    </p>
                    <p className="mt-2 text-sm text-[var(--tekst-pomocniczy)]">{album.ensemble}</p>
                    <button
                      type="button"
                      onClick={() => setSelected(album)}
                      className="focus-ring mt-4 self-start border-b border-[var(--czerwony)] pb-0.5 text-sm font-medium text-[var(--czerwony)]"
                    >
                      {t.discography.details}
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        )}

        {canToggle ? (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="focus-ring border border-[var(--obramowanie)] bg-[var(--papier)] px-4 py-2.5 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--czarny)] transition-colors hover:border-[var(--czerwony)] hover:text-[var(--czerwony)]"
              aria-expanded={expanded}
            >
              {expanded
                ? t.discography.showLess
                : `${t.discography.showMore} (${filtered.length - previewLimit})`}
            </button>
          </div>
        ) : null}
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
                {isVibrantAlbum(selected) ? (
                  <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--czerwony)]">
                    Vibrant Records · {t.discography.vibrantHint}
                  </p>
                ) : null}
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
              {selectedBandcampEmbed ? (
                <iframe
                  title={`Bandcamp — ${selected.title}`}
                  src={selectedBandcampEmbed}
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
