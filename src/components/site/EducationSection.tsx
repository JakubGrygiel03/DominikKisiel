"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { pickLocalized, useLanguage } from "@/components/i18n/LanguageProvider";
import type { SiteSettings } from "@/lib/cms/types";
import { Reveal } from "./motion";

type EducationSectionProps = {
  settings: SiteSettings;
};

export function EducationSection({ settings }: EducationSectionProps) {
  const { lang, t } = useLanguage();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitting, setSubmitting] = useState(false);

  const heading = pickLocalized(
    lang,
    settings.philosophy_heading_pl,
    settings.philosophy_heading_en,
  );
  const p1 = pickLocalized(lang, settings.philosophy_p1_pl, settings.philosophy_p1_en);
  const p2 = pickLocalized(lang, settings.philosophy_p2_pl, settings.philosophy_p2_en);
  const patroniteTitle = pickLocalized(
    lang,
    settings.patronite_title_pl,
    settings.patronite_title_en,
  );
  const patroniteDesc = pickLocalized(
    lang,
    settings.patronite_description_pl,
    settings.patronite_description_en,
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatus("idle");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          lang,
          source: "website-education",
          website,
        }),
      });
      if (!res.ok) {
        setStatus("error");
        return;
      }
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="edukacja" className="border-b border-[var(--obramowanie)] bg-[var(--powierzchnia-ciepla)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          <Reveal>
            <p className="section-eyebrow">{lang === "pl" ? "Edukacja" : "Education"}</p>
            <h2 className="section-title mt-3 text-3xl sm:text-4xl lg:text-5xl">{heading}</h2>
            <div className="mt-5 space-y-3 text-base leading-relaxed text-[var(--czarny)]">
              <p>{p1}</p>
              <p>{p2}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent("dk:contact-intent", {
                    detail: {
                      intent: "workshops",
                      project: "Warsztaty PIANOWORKS / Masterclass",
                    },
                  }),
                );
                document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="focus-ring mt-6 inline-flex border-b border-[var(--czerwony)] pb-0.5 text-sm font-medium text-[var(--czerwony)]"
            >
              {t.education.workshopsCta}
            </button>
          </Reveal>

          <Reveal delay={0.12} className="space-y-5">
            <article className="editorial-card p-5 sm:p-6">
              <h3 className="font-serif text-xl">{patroniteTitle}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--tekst-pomocniczy)]">
                {patroniteDesc}
              </p>
              {settings.patronite_url ? (
                <a
                  href={settings.patronite_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost focus-ring mt-5 inline-flex w-fit items-center gap-2 self-start"
                >
                  {t.education.patroniteCta}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
                </a>
              ) : null}
            </article>

            <article className="editorial-card p-5 sm:p-6">
              <h3 className="font-serif text-xl">{t.education.newsletterTitle}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--tekst-pomocniczy)]">{t.education.newsletterBody}</p>
              <form onSubmit={onSubmit} className="relative mt-4 flex flex-col gap-3 sm:flex-row">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="newsletter-website">Website</label>
                  <input
                    id="newsletter-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                <label className="sr-only" htmlFor="newsletter-email">
                  E-mail
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.education.newsletterPlaceholder}
                  className="focus-ring min-w-0 flex-1 rounded-sm border border-[var(--obramowanie)] bg-[var(--bialy)] px-3 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="focus-ring rounded-sm bg-[var(--czarny)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-white hover:opacity-90 disabled:opacity-60"
                >
                  {t.education.newsletterSubmit}
                </button>
              </form>
              {status === "success" ? (
                <p className="mt-3 text-sm text-[var(--sukces)]" role="status">
                  {t.education.newsletterSuccess}
                </p>
              ) : null}
              {status === "error" ? (
                <p className="mt-3 text-sm text-[var(--blad)]" role="status">
                  {lang === "pl" ? "Nie udało się zapisać. Spróbuj ponownie." : "Could not subscribe. Try again."}
                </p>
              ) : null}
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}