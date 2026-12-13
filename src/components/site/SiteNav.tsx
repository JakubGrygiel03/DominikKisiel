"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Lang } from "@/lib/i18n/dictionaries";

const NAV_LINKS = [
  { hash: "#projekty", key: "projects" as const },
  { hash: "#koncerty", key: "concerts" as const },
  { hash: "#dyskografia", key: "discography" as const },
  { hash: "#edukacja", key: "education" as const },
  { hash: "#epk", key: "epk" as const },
  { hash: "#kontakt", key: "contact" as const },
];

export function SiteNav() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const LangBtn = ({ code }: { code: Lang }) => (
    <button
      type="button"
      onClick={() => setLang(code)}
      className={`focus-ring rounded px-2 py-1 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
        lang === code
          ? "bg-[var(--czerwony)] text-white"
          : "text-[var(--czarny)]/70 hover:text-[var(--czarny)]"
      }`}
      aria-pressed={lang === code}
    >
      {code.toUpperCase()}
    </button>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--obramowanie)] bg-[var(--bialy)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/#hero" className="focus-ring group min-w-0" onClick={close}>
          <span className="font-serif text-xl tracking-wide text-[var(--czarny)] sm:text-2xl">
            DOMINIK KISIEL
          </span>
          <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--tekst-pomocniczy)]">
            Gdańsk
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main">
          {NAV_LINKS.map((item) => (
            <a
              key={item.hash}
              href={item.hash}
              className="focus-ring text-sm text-[var(--czarny)] transition-colors hover:text-[var(--czerwony)]"
            >
              {t.nav[item.key]}
            </a>
          ))}
          <div className="ml-2 flex items-center gap-1 border-l border-[var(--obramowanie)] pl-3">
            <LangBtn code="pl" />
            <LangBtn code="en" />
          </div>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <LangBtn code="pl" />
          <LangBtn code="en" />
          <button
            type="button"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded border border-[var(--obramowanie)]"
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-[var(--obramowanie)] bg-[var(--bialy)] lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6" aria-label="Mobile">
            {NAV_LINKS.map((item) => (
              <a
                key={item.hash}
                href={item.hash}
                onClick={close}
                className="focus-ring rounded px-2 py-3 text-base text-[var(--czarny)] hover:bg-[var(--papier)] hover:text-[var(--czerwony)]"
              >
                {t.nav[item.key]}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
