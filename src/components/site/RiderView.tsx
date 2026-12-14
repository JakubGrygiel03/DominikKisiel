"use client";

import Link from "next/link";
import { Printer } from "lucide-react";
import { pickLocalized, useLanguage } from "@/components/i18n/LanguageProvider";
import type { Project, SiteSettings } from "@/lib/cms/types";

type RiderViewProps = {
  settings: SiteSettings;
  projects: Project[];
};

export function RiderView({ settings, projects }: RiderViewProps) {
  const { lang, setLang, t } = useLanguage();

  const bioShort = pickLocalized(lang, settings.bio_short_pl, settings.bio_short_en);
  const city = pickLocalized(lang, settings.city_country_pl, settings.city_country_en);
  const riderItems = [...settings.rider_items].sort((a, b) => a.sort_order - b.sort_order);
  const visibleProjects = [...projects]
    .filter((p) => p.is_visible)
    .sort((a, b) => a.sort_order - b.sort_order);

  return (
    <div className="rider-page min-h-full bg-[var(--papier)]">
      <header className="no-print border-b border-[var(--obramowanie)] bg-[var(--bialy)]">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="focus-ring font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--tekst-pomocniczy)] hover:text-[var(--czarny)]"
          >
            ← {t.rider.back}
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 border border-[var(--obramowanie)] p-0.5">
              {(["pl", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`focus-ring px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] ${
                    lang === code
                      ? "bg-[var(--czerwony)] text-white"
                      : "text-[var(--czarny)]/70 hover:text-[var(--czarny)]"
                  }`}
                  aria-pressed={lang === code}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="focus-ring inline-flex items-center gap-2 rounded-sm bg-[var(--czerwony)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-white hover:bg-[var(--czerwony-hover)]"
            >
              <Printer className="h-4 w-4" aria-hidden />
              {t.rider.print}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--czerwony)]">
          Dominik Kisiel · {city}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium sm:text-4xl">{t.rider.title}</h1>

        <section className="mt-10">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
            Bio
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--tekst-pomocniczy)]">{bioShort}</p>
        </section>

        {visibleProjects.length > 0 ? (
          <section className="mt-10">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
              {lang === "pl" ? "Składy koncertowe" : "Concert ensembles"}
            </h2>
            <ul className="mt-4 space-y-4">
              {visibleProjects.map((project) => (
                <li key={project.id} className="border-b border-[var(--obramowanie)] pb-4 last:border-0">
                  <p className="font-serif text-lg">
                    {pickLocalized(lang, project.title_pl, project.title_en)}
                  </p>
                  {project.lineup ? (
                    <p className="mt-1 text-sm leading-relaxed text-[var(--tekst-pomocniczy)]">
                      {project.lineup}
                    </p>
                  ) : null}
                  {project.subtitle ? (
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--tekst-pomocniczy)]">
                      {project.subtitle}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="mt-10">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
            {t.rider.requirements}
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[var(--tekst-pomocniczy)]">
            {riderItems.map((item) => (
              <li key={item.id}>{pickLocalized(lang, item.text_pl, item.text_en)}</li>
            ))}
          </ol>
        </section>

        <section className="mt-10 border-t border-[var(--obramowanie)] pt-8">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
            {t.rider.contact}
          </h2>
          <p className="mt-3 font-serif text-xl">Dominik Kisiel</p>
          <a
            href={`mailto:${settings.booking_email}`}
            className="focus-ring mt-1 inline-block text-sm text-[var(--czerwony)]"
          >
            {settings.booking_email}
          </a>
          <ul className="mt-4 space-y-1 text-sm text-[var(--tekst-pomocniczy)]">
            <li>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--tekst-pomocniczy)]">
                Spotify ·
              </span>{" "}
              {settings.spotify_url}
            </li>
            <li>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--tekst-pomocniczy)]">
                Bandcamp ·
              </span>{" "}
              {settings.bandcamp_url}
            </li>
            <li>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--tekst-pomocniczy)]">
                YouTube ·
              </span>{" "}
              {settings.youtube_url}
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
