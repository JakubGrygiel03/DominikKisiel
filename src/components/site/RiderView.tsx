"use client";

import Link from "next/link";
import { useState } from "react";
import { Printer } from "lucide-react";
import { pickLocalized, useLanguage } from "@/components/i18n/LanguageProvider";
import type { RiderItem, SiteSettings } from "@/lib/cms/types";

type RiderViewProps = {
  settings: SiteSettings;
};

type RiderTab = "solo" | "ensemble";

/** Ensemble-only notes: stageplot / channel list (legacy id r9 or matching copy). */
function isEnsembleOnlyItem(item: RiderItem): boolean {
  if (item.id === "r9") return true;
  const blob = `${item.text_pl}\n${item.text_en}`;
  return /stageplot|stage plot|lista kanałów|channel list/i.test(blob);
}

export function RiderView({ settings }: RiderViewProps) {
  const { lang, setLang, t } = useLanguage();
  const [tab, setTab] = useState<RiderTab>("solo");

  const city = pickLocalized(lang, settings.city_country_pl, settings.city_country_en);
  const management = pickLocalized(
    lang,
    settings.management_line_pl,
    settings.management_line_en,
  );
  const contractNote = pickLocalized(
    lang,
    settings.contract_note_pl,
    settings.contract_note_en,
  );
  const riderItems = [...settings.rider_items].sort((a, b) => a.sort_order - b.sort_order);
  const soloItems = riderItems.filter((item) => !isEnsembleOnlyItem(item));
  const ensembleItems = riderItems.filter((item) => isEnsembleOnlyItem(item));
  // Avoid duplicating t.rider.ensembleNote when CMS already has the stageplot point.
  const showEnsembleFallbackNote = ensembleItems.length === 0;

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
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--tekst-pomocniczy)]">
          {lang === "pl"
            ? "Dokument wyłącznie dla realizatorów i organizatorów koncertu — bez press sheetu i materiałów medialnych."
            : "Document for production and organisers only — no press sheet or media materials."}
        </p>

        <div
          className="no-print mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label={t.rider.title}
        >
          {(
            [
              ["solo", t.rider.soloTab],
              ["ensemble", t.rider.ensembleTab],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`focus-ring border px-3 py-1.5 font-mono text-[12px] font-bold uppercase tracking-[0.08em] ${
                tab === id
                  ? "border-[var(--czerwony)] bg-[var(--czerwony)] text-white"
                  : "border-[var(--obramowanie)] bg-[var(--bialy)] text-[var(--czarny)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Print both sections; screen shows active tab */}
        <section
          className={`rider-print-block mt-8 ${tab === "solo" ? "block" : "hidden print:block"}`}
          role="tabpanel"
        >
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
            {t.rider.requirements}
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-[var(--czarny)]">
            {soloItems.map((item) => (
              <li key={item.id}>{pickLocalized(lang, item.text_pl, item.text_en)}</li>
            ))}
          </ol>
        </section>

        <section
          className={`rider-print-block mt-8 ${tab === "ensemble" ? "block" : "hidden print:block"}`}
          role="tabpanel"
        >
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
            {t.rider.ensembleRequirements}
          </h2>
          {showEnsembleFallbackNote ? (
            <p className="mt-4 text-sm leading-relaxed text-[var(--tekst-pomocniczy)]">
              {t.rider.ensembleNote}
            </p>
          ) : null}
          {ensembleItems.length > 0 ? (
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--czarny)]">
              {ensembleItems.map((item) => (
                <li key={item.id}>{pickLocalized(lang, item.text_pl, item.text_en)}</li>
              ))}
            </ul>
          ) : null}
        </section>

        <section className="rider-print-block mt-10 border-t border-[var(--obramowanie)] pt-8">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
            {t.rider.contact}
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
          {contractNote ? (
            <p className="mt-4 text-sm text-[var(--tekst-pomocniczy)]">{contractNote}</p>
          ) : null}
        </section>
      </main>
    </div>
  );
}
