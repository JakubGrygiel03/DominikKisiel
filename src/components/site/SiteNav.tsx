"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Lang } from "@/lib/i18n/dictionaries";
import {
  NAV_SECTION_IDS,
  normalizeSectionOrder,
  type HomepageSectionId,
} from "@/lib/site/sections";

type NavSectionId = (typeof NAV_SECTION_IDS)[number];

const NAV_META: Record<
  NavSectionId,
  { hash: string; key: "projects" | "concerts" | "discography" | "education" | "epk" | "contact" }
> = {
  projekty: { hash: "#projekty", key: "projects" },
  koncerty: { hash: "#koncerty", key: "concerts" },
  dyskografia: { hash: "#dyskografia", key: "discography" },
  edukacja: { hash: "#edukacja", key: "education" },
  epk: { hash: "#epk", key: "epk" },
  kontakt: { hash: "#kontakt", key: "contact" },
};

function LangSwitch({
  active,
  onSelect,
}: {
  active: Lang;
  onSelect: (code: Lang) => void;
}) {
  const next = active === "pl" ? "en" : "pl";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={active === "en"}
      aria-label={active === "pl" ? "Switch to English" : "Przełącz na polski"}
      onClick={() => onSelect(next)}
      className="focus-ring relative grid grid-cols-2 rounded-sm border border-[var(--obramowanie)] bg-[var(--papier)] p-0.5"
    >
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-y-0.5 w-[calc(50%-2px)] rounded-sm bg-[var(--czerwony)] transition-[left] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active === "en" ? "left-1/2" : "left-0.5"
        }`}
      />
      {(["pl", "en"] as const).map((code) => (
        <span
          key={code}
          className={`relative z-10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-300 ${
            active === code ? "text-white" : "text-[var(--tekst-pomocniczy)]"
          }`}
        >
          {code.toUpperCase()}
        </span>
      ))}
    </button>
  );
}

export function SiteNav({ sectionOrder }: { sectionOrder?: HomepageSectionId[] }) {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = useMemo(() => {
    const order = normalizeSectionOrder(sectionOrder);
    return order
      .filter((id): id is NavSectionId => (NAV_SECTION_IDS as readonly string[]).includes(id))
      .map((id) => NAV_META[id]);
  }, [sectionOrder]);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background,box-shadow,border-color] duration-300 ${
        scrolled
          ? "border-[var(--obramowanie)] bg-[rgba(255,255,255,0.9)] shadow-[0_10px_30px_-24px_rgba(30,27,19,0.45)] backdrop-blur-md"
          : "border-transparent bg-[var(--bialy)]"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <Link href="/#hero" className="focus-ring group min-w-0" onClick={close}>
          <span className="font-serif text-xl font-semibold tracking-wide text-[var(--czarny)] transition-colors group-hover:text-[var(--czerwony)] sm:text-2xl">
            DOMINIK KISIEL
          </span>
          <span className="mt-0.5 block font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--tekst-pomocniczy)]">
            Gdańsk
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main">
          {navLinks.map((item) => (
            <a
              key={item.hash}
              href={item.hash}
              className="focus-ring relative text-[0.95rem] font-semibold text-[var(--czarny)] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[var(--czerwony)] after:transition-[width] after:duration-300 hover:text-[var(--czerwony)] hover:after:w-full"
            >
              {t.nav[item.key]}
            </a>
          ))}
          <div className="ml-2 border-l border-[var(--obramowanie)] pl-3">
            <LangSwitch active={lang} onSelect={setLang} />
          </div>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <LangSwitch active={lang} onSelect={setLang} />
          <button
            type="button"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center border border-[var(--obramowanie)]"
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
            {navLinks.map((item) => (
              <a
                key={item.hash}
                href={item.hash}
                onClick={close}
                className="focus-ring rounded px-2 py-3 text-base font-semibold text-[var(--czarny)] hover:bg-[var(--papier)] hover:text-[var(--czerwony)]"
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
