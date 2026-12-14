"use client";

import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Album, SiteSettings } from "@/lib/cms/types";
import { bandcampAlbumEmbedUrl } from "@/lib/site/embeds";
import { Reveal } from "./motion";

type ListeningSectionProps = {
  settings: SiteSettings;
  featuredAlbum: Album | undefined;
};

export function ListeningSection({ settings, featuredAlbum }: ListeningSectionProps) {
  const { lang, t } = useLanguage();

  const spotifyEmbed =
    settings.spotify_embed_url ||
    "https://open.spotify.com/embed/artist/0z9KFAGvboZjTA1Li0OYuJ?utm_source=generator&theme=0";

  const featuredTitle = featuredAlbum?.title;
  const bandcampId = featuredAlbum?.bandcamp_album_id;

  return (
    <section
      id="odsluch"
      className="border-b border-[var(--obramowanie-ciemne)] bg-[var(--ciemna-sekcja)] text-[var(--papier)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <p className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--ceglany)]">
            {t.listening.subtitle}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-[-0.02em] text-[var(--papier)] sm:text-4xl lg:text-5xl">
            {t.listening.title}
          </h2>
          {featuredTitle ? (
            <p className="mt-3 max-w-2xl text-base text-[var(--tekst-ciemne-muted)]">
              {lang === "pl" ? "Wyróżnione: " : "Featured: "}
              <span className="font-medium text-[var(--papier)]">{featuredTitle}</span>
            </p>
          ) : null}
        </Reveal>

        <Reveal className="mt-8 grid gap-6 lg:grid-cols-2" delay={0.12}>
          <aside>
            <h3 className="mb-3 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--ceglany)]">
              Spotify
            </h3>
            <div className="overflow-hidden rounded-sm border border-[var(--obramowanie-ciemne)]">
              <iframe
                title="Spotify — Dominik Kisiel"
                src={spotifyEmbed}
                width="100%"
                height="352"
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                className="block min-h-[352px] w-full border-0 bg-[var(--ciemna-sekcja)]"
              />
            </div>
          </aside>

          {bandcampId ? (
            <aside>
              <h3 className="mb-3 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--ceglany)]">
                Bandcamp
              </h3>
              <div className="overflow-hidden rounded-sm border border-[var(--obramowanie-ciemne)]">
                <iframe
                  title={`Bandcamp — ${featuredTitle ?? "Album"}`}
                  src={bandcampAlbumEmbedUrl(bandcampId, true)}
                  seamless
                  width="100%"
                  height="352"
                  loading="lazy"
                  className="block min-h-[352px] w-full border-0 bg-transparent"
                />
              </div>
            </aside>
          ) : (
            <aside className="flex flex-col justify-center rounded-sm border border-[var(--obramowanie-ciemne)] p-6">
              <p className="text-sm text-[var(--tekst-ciemne-muted)]">
                {lang === "pl"
                  ? "Pełna dyskografia na Bandcamp."
                  : "Full discography on Bandcamp."}
              </p>
            </aside>
          )}
        </Reveal>

        <Reveal className="mt-8 flex flex-wrap gap-4" delay={0.2}>
          <a
            href={settings.youtube_url}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center gap-2 border border-[var(--obramowanie-ciemne)] px-4 py-2.5 font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--papier)] transition-colors hover:border-[var(--ceglany)] hover:text-[var(--ceglany)]"
          >
            {t.listening.youtube}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
          <a
            href={featuredAlbum?.bandcamp_url || settings.bandcamp_url}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center gap-2 border border-[var(--obramowanie-ciemne)] px-4 py-2.5 font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--papier)] transition-colors hover:border-[var(--ceglany)] hover:text-[var(--ceglany)]"
          >
            {t.listening.bandcamp}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}