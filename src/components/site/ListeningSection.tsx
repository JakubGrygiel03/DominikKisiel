"use client";

import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Album, SiteSettings } from "@/lib/cms/types";
import { DEFAULT_SPOTIFY_EMBED, youtubeEmbedUrl } from "@/lib/site/embeds";
import { Reveal } from "./motion";
import { SpotifyConsent } from "./SpotifyConsent";

type ListeningSectionProps = {
  settings: SiteSettings;
  featuredAlbum: Album | undefined;
};

export function ListeningSection({ settings, featuredAlbum }: ListeningSectionProps) {
  const { lang, t } = useLanguage();

  const spotifyEmbed = settings.spotify_embed_url || DEFAULT_SPOTIFY_EMBED;
  const youtubeSource =
    settings.youtube_video_url || settings.youtube_url || "https://www.youtube.com/@DominikKisielPiano";
  const youtubeEmbed = youtubeEmbedUrl(youtubeSource);
  const youtubeLink = youtubeSource || settings.youtube_url;
  const bandcampHref = settings.bandcamp_url || featuredAlbum?.bandcamp_url || "";
  const featuredTitle = featuredAlbum?.title;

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
              <SpotifyConsent>
              <iframe
                title="Spotify — Dominik Kisiel"
                src={spotifyEmbed}
                width="100%"
                height="352"
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                className="block min-h-[352px] w-full border-0 bg-[var(--ciemna-sekcja)]"
              />
              </SpotifyConsent>
            </div>
          </aside>

          <aside>
            <h3 className="mb-3 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--ceglany)]">
              {t.listening.youtube}
            </h3>
            {youtubeEmbed ? (
              <div className="overflow-hidden rounded-sm border border-[var(--obramowanie-ciemne)]">
                <div className="relative aspect-video w-full bg-black">
                  <iframe
                    title="YouTube — Dominik Kisiel"
                    src={youtubeEmbed}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>
              </div>
            ) : (
              <div className="flex min-h-[220px] flex-col justify-between gap-4 rounded-sm border border-[var(--obramowanie-ciemne)] p-5 sm:min-h-[280px] sm:p-6">
                <div>
                  <p className="font-serif text-xl text-[var(--papier)] sm:text-2xl">
                    {lang === "pl" ? "Wideo live & Pianoworks" : "Live video & Pianoworks"}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--tekst-ciemne-muted)]">
                    {lang === "pl"
                      ? "Nagrania koncertowe i wideo — wkrótce premierowy zapis Live in Kalisz. Zapraszamy na oficjalny kanał YouTube."
                      : "Live performances and video — Live in Kalisz concert footage coming soon. Visit the official YouTube channel."}
                  </p>
                </div>
                <a
                  href={youtubeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex w-fit items-center gap-2 border border-[var(--obramowanie-ciemne)] px-4 py-2.5 font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--papier)] transition-colors hover:border-[var(--ceglany)] hover:text-[var(--ceglany)]"
                >
                  {t.listening.youtubeFallback}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
            )}
          </aside>
        </Reveal>

        <Reveal className="mt-8" delay={0.2}>
          {bandcampHref ? (
            <a
              href={bandcampHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-3 border border-[var(--obramowanie-ciemne)] bg-[rgba(250,243,229,0.04)] p-5 transition-colors hover:border-[var(--ceglany)] sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ceglany)]">
                  Vibrant Records
                </p>
                <p className="mt-2 font-serif text-xl text-[var(--papier)] sm:text-2xl">
                  {t.listening.bandcampBuy}
                </p>
                <p className="mt-2 text-sm text-[var(--tekst-ciemne-muted)]">{t.listening.bandcampNote}</p>
              </div>
              <span className="focus-ring inline-flex w-fit shrink-0 items-center gap-2 border border-[var(--ceglany)] px-4 py-2.5 font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--ceglany)] transition-colors group-hover:bg-[var(--ceglany)] group-hover:text-[var(--ciemna-sekcja)]">
                Bandcamp
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </span>
            </a>
          ) : null}

          <div className={bandcampHref ? "mt-4" : undefined}>
            <a
              href={settings.youtube_url || youtubeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--tekst-ciemne-muted)] transition-colors hover:text-[var(--ceglany)]"
            >
              {t.listening.openChannel}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
