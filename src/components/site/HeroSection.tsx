"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EditorialArtwork } from "@/components/EditorialArtwork";
import { pickLocalized, useLanguage } from "@/components/i18n/LanguageProvider";
import type { Album, SiteSettings } from "@/lib/cms/types";
import { FadeIn } from "./motion";

type HeroSectionProps = {
  settings: SiteSettings;
  featuredAlbum: Album | undefined;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ settings, featuredAlbum }: HeroSectionProps) {
  const { lang, t } = useLanguage();
  const reduce = useReducedMotion();

  const eyebrow = pickLocalized(lang, settings.hero_eyebrow_pl, settings.hero_eyebrow_en);
  const title = pickLocalized(lang, settings.hero_title_pl, settings.hero_title_en);
  const subtitle = pickLocalized(lang, settings.hero_subtitle_pl, settings.hero_subtitle_en);
  const caption = pickLocalized(lang, settings.portrait_caption_pl, settings.portrait_caption_en);
  const releaseLabel = pickLocalized(
    lang,
    settings.featured_release_label_pl,
    settings.featured_release_label_en,
  );

  const item = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease },
        };

  return (
    <section id="hero" className="relative overflow-hidden border-b border-[var(--obramowanie)] bg-[var(--papier)]">
      <div
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(96,69,40,0.12),transparent_68%)]"
        aria-hidden
      />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-8 gap-y-4 px-4 pt-3 pb-5 sm:px-6 sm:pt-5 sm:pb-7 lg:grid-cols-[1.1fr_0.9fr] lg:grid-rows-[auto_auto] lg:gap-x-10 lg:py-7">
        {/* Left copy — stretches to photo row height, then centers evenly */}
        <div className="order-2 flex flex-col justify-center space-y-5 self-stretch lg:order-1 lg:row-start-1">
          <motion.p className="section-eyebrow" {...item(0.05)}>
            {eyebrow}
          </motion.p>
          <motion.h1
            className="font-serif text-5xl font-semibold leading-[1.02] tracking-[-0.03em] text-[var(--czarny)] sm:text-6xl lg:text-7xl"
            {...item(0.12)}
          >
            {title}
          </motion.h1>
          <motion.p
            className="max-w-xl text-lg leading-relaxed text-[var(--czarny)] sm:text-xl"
            {...item(0.2)}
          >
            {subtitle}
          </motion.p>
          <motion.div className="flex flex-wrap gap-3 pt-1" {...item(0.28)}>
            <a href="#odsluch" className="focus-ring btn-primary">
              {t.hero.listen}
            </a>
            <a href="#kontakt" className="focus-ring btn-ghost">
              {t.hero.booking}
            </a>
          </motion.div>

          {settings.featured_release_visible && featuredAlbum ? (
            <motion.div
              className="relative mt-1 overflow-hidden border border-[var(--obramowanie)] bg-[var(--bialy)] p-4 sm:p-5"
              {...item(0.36)}
            >
              <div className="absolute inset-y-0 left-0 w-[3px] bg-[var(--czerwony)]" aria-hidden />
              <div className="flex flex-wrap items-start justify-between gap-3 pl-2">
                <div>
                  <span className="section-eyebrow">{releaseLabel}</span>
                  <p className="mt-2 font-serif text-xl font-semibold leading-snug text-[var(--czarny)] sm:text-2xl">
                    {featuredAlbum.title}
                  </p>
                  <p className="mt-2 text-[0.95rem] text-[var(--tekst-pomocniczy)]">
                    {[featuredAlbum.year, featuredAlbum.label, featuredAlbum.ensemble]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                {featuredAlbum.year === "2026" ? (
                  <span className="bg-[var(--czerwony)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white">
                    {lang === "pl" ? "Nowe" : "New"}
                  </span>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </div>

        {/* Photo alone defines row 1 height (caption lives in row 2) */}
        <FadeIn
          className="order-1 mx-auto w-full max-w-[min(100%,22rem)] sm:max-w-md lg:order-2 lg:mx-0 lg:max-w-none lg:row-start-1"
          delay={0.15}
        >
          <div className="relative border border-[var(--obramowanie)] bg-[var(--bialy)] p-2 sm:p-2.5">
            <div
              className="pointer-events-none absolute -inset-3 -z-10 bg-[linear-gradient(145deg,rgba(96,69,40,0.08),transparent_55%)]"
              aria-hidden
            />
            <EditorialArtwork
              src={settings.portrait_url}
              title={title}
              subtitle={caption}
              year={settings.portrait_year}
              alt={title}
              aspect="hero"
              className="mx-auto border-0 shadow-none"
              priority
            />
          </div>
        </FadeIn>

        {caption ? (
          <p className="order-3 max-w-sm font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--tekst-pomocniczy)] lg:col-start-2 lg:row-start-2">
            {caption}
            {settings.portrait_year ? ` · ${settings.portrait_year}` : ""}
          </p>
        ) : null}
      </div>
    </section>
  );
}
