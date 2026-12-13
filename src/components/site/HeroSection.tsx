"use client";

import { EditorialArtwork } from "@/components/EditorialArtwork";
import { pickLocalized, useLanguage } from "@/components/i18n/LanguageProvider";
import type { Album, SiteSettings } from "@/lib/cms/types";

type HeroSectionProps = {
  settings: SiteSettings;
  featuredAlbum: Album | undefined;
};

export function HeroSection({ settings, featuredAlbum }: HeroSectionProps) {
  const { lang, t } = useLanguage();

  const eyebrow = pickLocalized(lang, settings.hero_eyebrow_pl, settings.hero_eyebrow_en);
  const title = pickLocalized(lang, settings.hero_title_pl, settings.hero_title_en);
  const subtitle = pickLocalized(lang, settings.hero_subtitle_pl, settings.hero_subtitle_en);
  const caption = pickLocalized(lang, settings.portrait_caption_pl, settings.portrait_caption_en);
  const releaseLabel = pickLocalized(
    lang,
    settings.featured_release_label_pl,
    settings.featured_release_label_en,
  );

  return (
    <section id="hero" className="border-b border-[var(--obramowanie)] bg-[var(--papier)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div className="order-2 space-y-6 lg:order-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--czerwony)]">
            {eyebrow}
          </p>
          <h1 className="font-serif text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-[var(--tekst-pomocniczy)] sm:text-lg">
            {subtitle}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#odsluch"
              className="focus-ring inline-flex items-center justify-center rounded-sm bg-[var(--czerwony)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white transition-colors hover:bg-[var(--czerwony-hover)]"
            >
              {t.hero.listen}
            </a>
            <a
              href="#kontakt"
              className="focus-ring inline-flex items-center justify-center rounded-sm border border-[var(--obramowanie)] bg-[var(--bialy)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--czarny)] transition-colors hover:border-[var(--czerwony)]"
            >
              {t.hero.booking}
            </a>
          </div>

          {settings.featured_release_visible && featuredAlbum ? (
            <div className="mt-4 rounded-sm border border-[var(--obramowanie)] bg-[var(--bialy)] p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--czerwony)]">
                    {releaseLabel}
                  </span>
                  <p className="mt-1 font-serif text-lg leading-snug">{featuredAlbum.title}</p>
                  <p className="mt-1 text-sm text-[var(--tekst-pomocniczy)]">
                    {[featuredAlbum.year, featuredAlbum.label, featuredAlbum.ensemble]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                {featuredAlbum.year === "2026" ? (
                  <span className="rounded-sm bg-[var(--czerwony)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white">
                    {lang === "pl" ? "Nowe" : "New"}
                  </span>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>

        <div className="order-1 lg:order-2">
          <EditorialArtwork
            src={settings.portrait_url}
            title={title}
            subtitle={caption}
            year={settings.portrait_year}
            alt={title}
            aspect="hero"
            className="shadow-sm"
            priority
          />
        </div>
      </div>
    </section>
  );
}