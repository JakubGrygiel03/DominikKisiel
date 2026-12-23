"use client";

import Link from "next/link";
import { useState } from "react";
import { ExternalLink, Printer } from "lucide-react";
import { EditorialArtwork } from "@/components/EditorialArtwork";
import { pickLocalized, useLanguage } from "@/components/i18n/LanguageProvider";
import { localizeSeedText } from "@/lib/i18n/localize-seed";
import type { Album, Project, SiteSettings } from "@/lib/cms/types";

type PressKitViewProps = {
  settings: SiteSettings;
  projects: Project[];
  albums: Album[];
};

export function PressKitView({ settings, projects, albums }: PressKitViewProps) {
  const { lang, setLang, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const city = pickLocalized(lang, settings.city_country_pl, settings.city_country_en);
  const management = pickLocalized(
    lang,
    settings.management_line_pl,
    settings.management_line_en,
  );
  const shortBio = pickLocalized(lang, settings.bio_short_pl, settings.bio_short_en);
  const longBio = pickLocalized(lang, settings.bio_long_pl, settings.bio_long_en);
  const visibleProjects = [...projects]
    .filter((p) => p.is_visible)
    .sort((a, b) => a.sort_order - b.sort_order);
  const featuredAlbums = [...albums]
    .sort((a, b) => a.sort_order - b.sort_order)
    .slice(0, 6);

  const links = [
    { label: "Bandcamp / Vibrant Records", href: settings.bandcamp_url },
    { label: "Spotify", href: settings.spotify_url },
    { label: "YouTube", href: settings.youtube_url },
    { label: "Instagram", href: settings.instagram_url },
    { label: "Facebook", href: settings.facebook_url },
    { label: "Patronite", href: settings.patronite_url },
  ].filter((l) => Boolean(l.href));

  async function copyShortBio() {
    try {
      await navigator.clipboard.writeText(shortBio);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="rider-page min-h-full bg-[var(--papier)]">
      <header className="no-print border-b border-[var(--obramowanie)] bg-[var(--bialy)]">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="focus-ring font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--tekst-pomocniczy)] hover:text-[var(--czarny)]"
          >
            ← {t.pressKit.back}
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={lang === "en"}
              aria-label={lang === "pl" ? "Switch to English" : "Przełącz na polski"}
              onClick={() => setLang(lang === "pl" ? "en" : "pl")}
              className="focus-ring relative grid grid-cols-2 rounded-sm border border-[var(--obramowanie)] bg-[var(--papier)] p-0.5"
            >
              <span
                aria-hidden
                className={`pointer-events-none absolute inset-y-0.5 w-[calc(50%-2px)] rounded-sm bg-[var(--czerwony)] transition-[left] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  lang === "en" ? "left-1/2" : "left-0.5"
                }`}
              />
              {(["pl", "en"] as const).map((code) => (
                <span
                  key={code}
                  className={`relative z-10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-300 ${
                    lang === code ? "text-white" : "text-[var(--tekst-pomocniczy)]"
                  }`}
                >
                  {code.toUpperCase()}
                </span>
              ))}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="focus-ring inline-flex items-center gap-2 rounded-sm bg-[var(--czerwony)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-white hover:bg-[var(--czerwony-hover)]"
            >
              <Printer className="h-4 w-4" aria-hidden />
              {t.pressKit.print}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--czerwony)]">
          Dominik Kisiel · {city}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium sm:text-4xl">{t.pressKit.title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--tekst-pomocniczy)]">
          {lang === "pl"
            ? "Pakiet dla mediów, festiwali i promotorów — bio, wyróżnienia, formaty, albumy, linki i zdjęcia."
            : "Pack for media, festivals and promoters — bio, highlights, formats, albums, links and photos."}
        </p>

        <section className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
              {t.pressKit.shortBio}
            </h2>
            <button
              type="button"
              onClick={copyShortBio}
              className="no-print focus-ring font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--czerwony)] hover:underline"
            >
              {copied ? t.pressKit.copied : t.pressKit.copyBio}
            </button>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--czarny)]">{shortBio}</p>
        </section>

        <section className="mt-10">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
            {t.pressKit.longBio}
          </h2>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[var(--czarny)]">
            {longBio}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
            {t.pressKit.highlights}
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-[var(--czarny)]">
            {settings.awards.map((a) => (
              <li key={a.id} className="border-l-2 border-[var(--ceglany)] pl-3">
                {pickLocalized(lang, a.text_pl, a.text_en)}
              </li>
            ))}
            <li className="border-l-2 border-[var(--ceglany)] pl-3">
              {lang === "pl"
                ? "Inauguracja 52. MFPJ w Kaliszu (21.11.2025) · Akademia Muzyczna w Gdańsku · wytwórnia Vibrant Records"
                : "Inauguration of the 52nd International Jazz Pianists Festival in Kalisz (21.11.2025) · Academy of Music in Gdańsk · Vibrant Records label"}
            </li>
          </ul>
        </section>

        {visibleProjects.length > 0 ? (
          <section className="mt-10">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
              {t.pressKit.formats}
            </h2>
            <ul className="mt-4 space-y-3">
              {visibleProjects.map((project) => (
                <li key={project.id} className="border-b border-[var(--obramowanie)] pb-3 last:border-0">
                  <p className="font-serif text-lg">
                    {pickLocalized(lang, project.title_pl, project.title_en)}
                  </p>
                  {project.subtitle ? (
                    <p className="mt-1 text-sm text-[var(--tekst-pomocniczy)]">
                      {localizeSeedText(project.subtitle, lang)}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {featuredAlbums.length > 0 ? (
          <section className="mt-10">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
              {t.pressKit.selectedAlbums}
            </h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {featuredAlbums.map((album) => (
                <li
                  key={album.id}
                  className="rider-print-block border border-[var(--obramowanie)] bg-[var(--bialy)] p-3"
                >
                  <EditorialArtwork
                    src={album.cover_url}
                    title={album.title}
                    subtitle={album.ensemble}
                    year={album.year}
                    label={album.label}
                    aspect="square"
                    className="rounded-none"
                  />
                  <p className="mt-3 font-serif text-base leading-snug">{album.title}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--tekst-pomocniczy)]">
                    {[album.year, album.label || album.ensemble].filter(Boolean).join(" · ")}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {settings.media_mentions.length > 0 ? (
          <section className="mt-10">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
              {t.epk.press}
            </h2>
            <ul className="mt-4 space-y-3">
              {settings.media_mentions.map((m) => (
                <li key={m.id} className="text-sm">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--czerwony)]">
                    {m.outlet}
                  </span>
                  <p className="mt-0.5 text-[var(--tekst-pomocniczy)]">
                    {m.url ? (
                      <a
                        href={m.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring inline-flex items-center gap-1 hover:text-[var(--czarny)]"
                      >
                        {pickLocalized(lang, m.title_pl, m.title_en)}
                        <ExternalLink className="h-3.5 w-3.5 no-print" aria-hidden />
                      </a>
                    ) : (
                      pickLocalized(lang, m.title_pl, m.title_en)
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="mt-10">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
            {t.pressKit.links}
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring text-[var(--czerwony)] hover:underline"
                >
                  {link.label}
                </a>
                <span className="ml-2 break-all text-[var(--tekst-pomocniczy)] print:inline">
                  {link.href}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
            {t.pressKit.photos}
          </h2>
          {settings.press_photos_url ? (
            <div className="mt-4">
              <a
                href={settings.press_photos_url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--czerwony)]"
              >
                {t.epk.photos}
                <ExternalLink className="h-3.5 w-3.5 no-print" aria-hidden />
              </a>
              {settings.press_photos_credit ? (
                <p className="mt-2 text-sm text-[var(--tekst-pomocniczy)]">
                  {t.pressKit.photoCredit}: {settings.press_photos_credit}
                </p>
              ) : null}
            </div>
          ) : (
            <p className="mt-4 text-sm text-[var(--tekst-pomocniczy)]">
              {lang === "pl"
                ? `Zdjęcia prasowe w wysokiej rozdzielczości (z podpisami autorów) udostępniane bezpośrednio przez management: ${settings.booking_email}.`
                : `High-resolution press photos (with photographer credits) available directly from management: ${settings.booking_email}.`}
            </p>
          )}
          {settings.portrait_url ? (
            <div className="rider-print-block mt-6 max-w-sm">
              <EditorialArtwork
                src={settings.portrait_url}
                title="Dominik Kisiel"
                subtitle={pickLocalized(
                  lang,
                  settings.portrait_caption_pl,
                  settings.portrait_caption_en,
                )}
                year={settings.portrait_year}
                aspect="hero"
              />
              {(settings.press_photos_credit ||
                settings.portrait_caption_pl ||
                settings.portrait_caption_en) && (
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--tekst-pomocniczy)]">
                  {settings.press_photos_credit
                    ? `${t.pressKit.photoCredit}: ${settings.press_photos_credit}`
                    : pickLocalized(lang, settings.portrait_caption_pl, settings.portrait_caption_en)}
                </p>
              )}
            </div>
          ) : null}
        </section>

        <section className="rider-print-block mt-10 border-t border-[var(--obramowanie)] pt-8">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
            {t.pressKit.contact}
          </h2>
          <p className="mt-3 font-serif text-xl">Dominik Kisiel</p>
          {management ? (
            <p className="mt-1 text-sm text-[var(--tekst-pomocniczy)]">{management}</p>
          ) : null}
          <a
            href={`mailto:${settings.booking_email}`}
            className="focus-ring mt-2 inline-block text-sm text-[var(--czerwony)]"
          >
            {settings.booking_email}
          </a>
          <p className="mt-4 text-sm text-[var(--tekst-pomocniczy)]">
            {pickLocalized(lang, settings.contract_note_pl, settings.contract_note_en)}
          </p>
        </section>
      </main>
    </div>
  );
}
