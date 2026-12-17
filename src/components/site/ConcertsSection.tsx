"use client";

import { useMemo, useState } from "react";
import { pickLocalized, useLanguage } from "@/components/i18n/LanguageProvider";
import { localizeSeedText } from "@/lib/i18n/localize-seed";
import type { Concert, SiteSettings } from "@/lib/cms/types";
import { Reveal } from "./motion";

type ConcertsSectionProps = {
  concerts: Concert[];
  settings: SiteSettings;
};

type Tab = "upcoming" | "archive";

const MONTHS_PL = [
  "",
  "Styczeń",
  "Luty",
  "Marzec",
  "Kwiecień",
  "Maj",
  "Czerwiec",
  "Lipiec",
  "Sierpień",
  "Wrzesień",
  "Październik",
  "Listopad",
  "Grudzień",
];

const MONTHS_EN = [
  "",
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatEventDate(
  dateStr: string,
  lang: "pl" | "en",
  time?: string,
  kind?: "upcoming" | "archive",
) {
  if (!dateStr) return "";
  // Year-only or multi-year label (e.g. "2018", "2024–2025")
  if (/^\d{4}([–-]\d{4})?$/.test(dateStr)) {
    return dateStr.replace("-", "–");
  }
  // Month + year without day (e.g. "2027-04" → "Kwiecień 2027")
  if (/^\d{4}-\d{2}$/.test(dateStr)) {
    const [y, m] = dateStr.split("-");
    const monthIndex = Number(m);
    const monthName = (lang === "pl" ? MONTHS_PL : MONTHS_EN)[monthIndex] || m;
    return `${monthName} ${y}`;
  }
  const parts = dateStr.split("-");
  if (parts.length === 3 && parts[0].length === 4) {
    const [y, m, d] = parts;
    // Archive placeholders YYYY-01-01 → show year only
    if (kind === "archive" && m === "01" && d === "01") {
      return y;
    }
    const formatted = lang === "pl" ? `${d}.${m}.${y}` : `${y}-${m}-${d}`;
    return time ? `${formatted} · ${time}` : formatted;
  }
  return dateStr;
}

export function ConcertsSection({ concerts, settings }: ConcertsSectionProps) {
  const { lang, t } = useLanguage();
  const [tab, setTab] = useState<Tab>("upcoming");

  const upcoming = useMemo(
    () =>
      concerts
        .filter((c) => c.kind === "upcoming" && c.status === "published")
        .sort((a, b) => a.sort_order - b.sort_order),
    [concerts],
  );

  const archive = useMemo(
    () =>
      concerts
        .filter((c) => c.kind === "archive" && c.status === "published")
        .sort((a, b) => a.sort_order - b.sort_order),
    [concerts],
  );

  const stages = pickLocalized(lang, settings.stages_strip_pl, settings.stages_strip_en);
  const list = tab === "upcoming" ? upcoming : archive;

  return (
    <section id="koncerty" className="border-b border-[var(--obramowanie)] bg-[var(--powierzchnia-ciepla)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <p className="section-eyebrow">{lang === "pl" ? "Kalendarium" : "Calendar"}</p>
          <h2 className="section-title mt-3 text-3xl sm:text-4xl lg:text-5xl">{t.concerts.title}</h2>
          <div className="hairline mt-5 max-w-md" />
        </Reveal>

        <div
          className="mt-8 flex gap-2 border-b border-[var(--obramowanie)]"
          role="tablist"
          aria-label={t.concerts.title}
        >
          {(["upcoming", "archive"] as const).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`focus-ring -mb-px border-b-2 px-4 py-2 font-mono text-[12px] font-bold uppercase tracking-[0.08em] transition-colors ${
                tab === key
                  ? "border-[var(--czerwony)] text-[var(--czarny)]"
                  : "border-transparent text-[var(--tekst-pomocniczy)] hover:text-[var(--czarny)]"
              }`}
            >
              {key === "upcoming" ? t.concerts.upcoming : t.concerts.archive}
            </button>
          ))}
        </div>

        <div className="mt-8" role="tabpanel">
          {tab === "upcoming" && upcoming.length === 0 ? (
            <div className="editorial-card p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-medium">{t.concerts.emptyTitle}</h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--tekst-pomocniczy)]">
                {t.concerts.emptyBody}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#kontakt"
                  className="focus-ring inline-flex rounded-sm bg-[var(--czerwony)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-white hover:bg-[var(--czerwony-hover)]"
                >
                  {t.concerts.askDate}
                </a>
                <a
                  href="#edukacja"
                  className="focus-ring inline-flex rounded-sm border border-[var(--obramowanie)] bg-[var(--powierzchnia-ciepla)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--czarny)] hover:border-[var(--czerwony)]"
                >
                  {t.concerts.notify}
                </a>
              </div>
            </div>
          ) : null}

          {list.length > 0 ? (
            <ul className="divide-y divide-[var(--obramowanie)] rounded-sm border border-[var(--obramowanie)] bg-[var(--bialy)]">
              {list.map((concert) => {
                const details = pickLocalized(lang, concert.details_pl, concert.details_en);
                const dateLabel = formatEventDate(
                  concert.event_date,
                  lang,
                  concert.event_time,
                  concert.kind,
                );
                const hasLinks = Boolean(concert.ticket_url || concert.event_url);
                return (
                  <li
                    key={concert.id}
                    className="grid gap-3 px-5 py-4 sm:grid-cols-[10rem_1fr_auto] sm:items-start sm:gap-6 sm:py-5"
                  >
                    <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--czerwony)]">
                      {dateLabel}
                    </p>
                    <div className="min-w-0">
                      <p className="font-serif text-lg">
                        {concert.city}
                        {concert.venue ? (
                          <span className="text-[var(--tekst-pomocniczy)]"> · {concert.venue}</span>
                        ) : null}
                      </p>
                      <p className="mt-1 text-sm text-[var(--tekst-pomocniczy)]">
                        {localizeSeedText(concert.project_name, lang)}
                      </p>
                      {details ? (
                        <p className="mt-2 text-sm text-[var(--tekst-pomocniczy)]">{details}</p>
                      ) : null}
                    </div>
                    {hasLinks ? (
                      <div className="flex flex-wrap gap-2 sm:justify-end">
                        {concert.ticket_url ? (
                          <a
                            href={concert.ticket_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-ring inline-flex bg-[var(--czerwony)] px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-white hover:bg-[var(--czerwony-hover)]"
                          >
                            {t.concerts.tickets}
                          </a>
                        ) : null}
                        {concert.event_url ? (
                          <a
                            href={concert.event_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-ring inline-flex border border-[var(--obramowanie)] bg-[var(--bialy)] px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--czarny)] hover:border-[var(--czerwony)]"
                          >
                            {t.concerts.event}
                          </a>
                        ) : null}
                      </div>
                    ) : (
                      <span className="hidden sm:block" />
                    )}
                  </li>
                );
              })}
            </ul>
          ) : null}

          {tab === "archive" && archive.length === 0 ? (
            <p className="text-sm text-[var(--tekst-pomocniczy)]">—</p>
          ) : null}
        </div>

        <div className="mt-8 border-t border-[var(--obramowanie)] pt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
            {t.concerts.stages}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--tekst-pomocniczy)]">{stages}</p>
        </div>
      </div>
    </section>
  );
}
