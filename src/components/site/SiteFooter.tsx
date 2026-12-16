"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { pickLocalized, useLanguage } from "@/components/i18n/LanguageProvider";
import type { SiteSettings } from "@/lib/cms/types";

type SiteFooterProps = {
  settings: SiteSettings;
};

const SOCIAL_KEYS = [
  { key: "spotify" as const, href: (s: SiteSettings) => s.spotify_url, label: "Spotify" },
  { key: "bandcamp" as const, href: (s: SiteSettings) => s.bandcamp_url, label: "Bandcamp" },
  { key: "youtube" as const, href: (s: SiteSettings) => s.youtube_url, label: "YouTube" },
  { key: "instagram" as const, href: (s: SiteSettings) => s.instagram_url, label: "Instagram" },
  { key: "facebook" as const, href: (s: SiteSettings) => s.facebook_url, label: "Facebook" },
];

export function SiteFooter({ settings }: SiteFooterProps) {
  const { lang, t } = useLanguage();
  const city = pickLocalized(lang, settings.city_country_pl, settings.city_country_en);

  return (
    <footer className="border-t border-[var(--obramowanie-ciemne)] bg-[var(--ciemna-sekcja)] text-[var(--papier)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-3">
            <p className="font-serif text-2xl font-semibold text-[var(--papier)]">Dominik Kisiel</p>
            <p className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--tekst-ciemne-muted)]">
              {city}
            </p>
            <a
              href={`mailto:${settings.booking_email}`}
              className="focus-ring inline-block text-sm text-[var(--ceglany)] hover:underline"
            >
              {settings.booking_email}
            </a>
            <p className="text-sm text-[var(--tekst-ciemne-muted)]">
              {pickLocalized(lang, settings.management_line_pl, settings.management_line_en)}
            </p>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--tekst-ciemne-muted)]">
              {lang === "pl" ? "Linki" : "Links"}
            </p>
            <ul className="space-y-2 text-[0.95rem]">
              <li>
                <Link href="/rider" className="focus-ring text-[var(--tekst-ciemne-muted)] hover:text-[var(--papier)]">
                  {t.footer.rider}
                </Link>
              </li>
              <li>
                <Link
                  href="/press-kit"
                  className="focus-ring text-[var(--tekst-ciemne-muted)] hover:text-[var(--papier)]"
                >
                  {t.footer.pressKit}
                </Link>
              </li>
              <li>
                <Link
                  href="/polityka-prywatnosci"
                  className="focus-ring text-[var(--tekst-ciemne-muted)] hover:text-[var(--papier)]"
                >
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="focus-ring text-[var(--tekst-ciemne-muted)] hover:text-[var(--papier)]"
                >
                  {t.footer.artistPanel}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 sm:col-span-2 lg:col-span-1">
            <p className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--tekst-ciemne-muted)]">
              {lang === "pl" ? "Muzyka i social" : "Music & social"}
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {SOCIAL_KEYS.map((item) => {
                const url = item.href(settings);
                if (!url) return null;
                return (
                  <li key={item.key}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex items-center gap-1 text-[0.95rem] text-[var(--tekst-ciemne-muted)] hover:text-[var(--ceglany)]"
                    >
                      {item.label}
                      <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden />
                    </a>
                  </li>
                );
              })}
              {settings.patronite_url ? (
                <li>
                  <a
                    href={settings.patronite_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1 text-[0.95rem] text-[var(--tekst-ciemne-muted)] hover:text-[var(--ceglany)]"
                  >
                    Patronite
                    <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden />
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-8 space-y-2 border-t border-[var(--obramowanie-ciemne)] pt-6">
          <p className="text-sm leading-relaxed text-[var(--tekst-ciemne-muted)]">
            {pickLocalized(lang, settings.contract_note_pl, settings.contract_note_en)}
          </p>
          <p className="font-mono text-[12px] text-[var(--tekst-ciemne-muted)]">
            {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}