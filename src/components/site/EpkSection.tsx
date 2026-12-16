"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { pickLocalized, useLanguage } from "@/components/i18n/LanguageProvider";
import type { SiteSettings } from "@/lib/cms/types";
import { Reveal } from "./motion";

type BioMode = "short" | "long";

type EpkSectionProps = {
  settings: SiteSettings;
};

export function EpkSection({ settings }: EpkSectionProps) {
  const { lang, t } = useLanguage();
  const [bioMode, setBioMode] = useState<BioMode>("short");
  const [copied, setCopied] = useState(false);

  const bio =
    bioMode === "short"
      ? pickLocalized(lang, settings.bio_short_pl, settings.bio_short_en)
      : pickLocalized(lang, settings.bio_long_pl, settings.bio_long_en);

  async function copyBio() {
    try {
      await navigator.clipboard.writeText(bio);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  return (
    <section id="epk" className="border-b border-[var(--obramowanie)] bg-[var(--papier)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <p className="section-eyebrow">EPK</p>
          <h2 className="section-title mt-3 text-3xl sm:text-4xl lg:text-5xl">{t.epk.title}</h2>
          <div className="hairline mt-5 max-w-md" />
        </Reveal>

        <div className="mt-6 flex gap-2">
          {(["short", "long"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setBioMode(mode)}
              className={`focus-ring rounded-sm border px-3 py-1.5 font-mono text-[12px] font-bold uppercase tracking-[0.08em] ${
                bioMode === mode
                  ? "border-[var(--czerwony)] bg-[var(--czerwony)] text-white"
                  : "border-[var(--obramowanie)] bg-[var(--bialy)] text-[var(--czarny)]"
              }`}
              aria-pressed={bioMode === mode}
            >
              {mode === "short" ? t.epk.short : t.epk.long}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-sm border border-[var(--obramowanie)] bg-[var(--bialy)] p-5 sm:p-6">
          <p className="whitespace-pre-line text-base leading-relaxed text-[var(--czarny)]">
            {bio}
          </p>
          <button
            type="button"
            onClick={copyBio}
            className="focus-ring mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--czerwony)] hover:underline"
          >
            {copied ? t.epk.copied : t.epk.copyBio}
          </button>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-xl">{t.epk.riderTitle}</h3>
              <p className="mt-2 text-sm text-[var(--tekst-pomocniczy)]">
                {lang === "pl"
                  ? "Wyłącznie technikalia dla realizatorów i organizatorów — Solo Piano oraz Kwartet / Trio."
                  : "Technical requirements for production and organisers only — Solo Piano and Quartet / Trio."}
              </p>
              {settings.rider_items.length > 0 ? (
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[0.95rem] leading-relaxed text-[var(--czarny)]">
                  {[...settings.rider_items]
                    .sort((a, b) => a.sort_order - b.sort_order)
                    .slice(0, 4)
                    .map((item) => (
                      <li key={item.id}>{pickLocalized(lang, item.text_pl, item.text_en)}</li>
                    ))}
                </ul>
              ) : null}
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/rider" className="btn-primary inline-flex">
                  {t.epk.openRider}
                </Link>
                {settings.rider_pdf_url ? (
                  <a
                    href={settings.rider_pdf_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1 rounded-sm border border-[var(--obramowanie)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] hover:border-[var(--czerwony)]"
                  >
                    {t.epk.downloadPdf}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                ) : null}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-xl">{t.epk.pressKitTitle}</h3>
              <p className="mt-2 text-sm text-[var(--tekst-pomocniczy)]">
                {lang === "pl"
                  ? "Pakiet dla mediów i festiwali: bio, wyróżnienia, albumy, linki i zdjęcia z podpisami."
                  : "Media pack for press and festivals: bio, highlights, albums, links and credited photos."}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/press-kit" className="btn-ghost inline-flex">
                  {t.epk.openPressKit}
                </Link>
                {settings.press_photos_url ? (
                  <a
                    href={settings.press_photos_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1 text-sm text-[var(--czerwony)]"
                  >
                    {t.epk.photos}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                ) : null}
              </div>
              {settings.press_photos_credit ? (
                <p className="mt-2 font-mono text-[11px] text-[var(--tekst-pomocniczy)]">
                  {lang === "pl" ? "Fot." : "Photo"}: {settings.press_photos_credit}
                </p>
              ) : null}
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-xl">{t.epk.awards}</h3>
              <ul className="mt-4 space-y-2 text-sm text-[var(--tekst-pomocniczy)]">
                {settings.awards.map((a) => (
                  <li key={a.id} className="border-l-2 border-[var(--ceglany)] pl-3">
                    {pickLocalized(lang, a.text_pl, a.text_en)}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-xl">{t.epk.press}</h3>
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
                          className="focus-ring hover:text-[var(--czarny)]"
                        >
                          {pickLocalized(lang, m.title_pl, m.title_en)}
                        </a>
                      ) : (
                        pickLocalized(lang, m.title_pl, m.title_en)
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {settings.press_quotes.length > 0 ? (
              <div>
                <h3 className="font-serif text-xl">{t.epk.quotes}</h3>
                <ul className="mt-4 space-y-4">
                  {settings.press_quotes.map((q) => (
                    <li key={q.id} className="border-l-2 border-[var(--obramowanie)] pl-4">
                      <p className="font-serif text-lg italic leading-snug">
                        “{pickLocalized(lang, q.quote_pl, q.quote_en)}”
                      </p>
                      {q.source ? (
                        <p className="mt-2 font-mono text-[11px] text-[var(--tekst-pomocniczy)]">{q.source}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}