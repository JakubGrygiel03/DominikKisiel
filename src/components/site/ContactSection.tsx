"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { pickLocalized, useLanguage } from "@/components/i18n/LanguageProvider";
import type { InquiryIntent, SiteSettings } from "@/lib/cms/types";
import { Reveal } from "./motion";

const INTENTS: InquiryIntent[] = ["booking", "workshops", "media", "collaboration"];

type ContactSectionProps = {
  settings: SiteSettings;
};

type ContactIntentDetail = {
  intent?: InquiryIntent;
  project?: string;
};

export function ContactSection({ settings }: ContactSectionProps) {
  const { lang, t } = useLanguage();
  const [intent, setIntent] = useState<InquiryIntent>("booking");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [projectName, setProjectName] = useState("");
  const [cityDate, setCityDate] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function onIntent(e: Event) {
      const detail = (e as CustomEvent<ContactIntentDetail>).detail || {};
      if (detail.intent && INTENTS.includes(detail.intent)) {
        setIntent(detail.intent);
      }
      if (typeof detail.project === "string") {
        setProjectName(detail.project);
      }
      setSuccess(false);
      setErrorMessage(null);
    }
    window.addEventListener("dk:contact-intent", onIntent);
    return () => window.removeEventListener("dk:contact-intent", onIntent);
  }, []);

  const intentLabels: Record<InquiryIntent, string> = {
    booking: t.contact.booking,
    workshops: t.contact.workshops,
    media: t.contact.media,
    collaboration: t.contact.collaboration,
  };

  const briefText = [
    `Intent: ${intent}`,
    `${senderName} <${senderEmail}>`,
    projectName,
    cityDate,
    "",
    message,
  ].join("\n");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intent,
          sender_name: senderName,
          sender_email: senderEmail,
          project_name: projectName,
          city_date: cityDate,
          message,
          website,
        }),
      });
      if (res.status === 429) {
        setErrorMessage(
          lang === "pl"
            ? "Zbyt wiele zapytań — spróbuj ponownie za chwilę."
            : "Too many requests — please try again in a moment.",
        );
        return;
      }
      if (!res.ok) {
        setErrorMessage(
          lang === "pl"
            ? "Nie udało się wysłać. Spróbuj ponownie."
            : "Could not send. Please try again.",
        );
        return;
      }
      setSuccess(true);
    } catch {
      setErrorMessage(
        lang === "pl"
          ? "Nie udało się wysłać. Spróbuj ponownie."
          : "Could not send. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  const mailto = `mailto:${encodeURIComponent(settings.booking_email)}?subject=${encodeURIComponent(
    `[Dominik Kisiel] ${intentLabels[intent]}`,
  )}&body=${encodeURIComponent(briefText)}`;

  const inputClass =
    "focus-ring w-full border border-[var(--obramowanie)] bg-[var(--bialy)] px-3 py-2.5 text-sm transition-colors focus:border-[var(--czerwony)]";

  const socialLinks = [
    { label: "Bandcamp", href: settings.bandcamp_url },
    { label: "Spotify", href: settings.spotify_url },
    { label: "YouTube", href: settings.youtube_url },
    { label: "Instagram", href: settings.instagram_url },
    { label: "Facebook", href: settings.facebook_url },
    { label: "Patronite", href: settings.patronite_url },
  ].filter((l) => Boolean(l.href));

  return (
    <section id="kontakt" className="border-t border-[var(--obramowanie)] bg-[var(--bialy)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <p className="section-eyebrow">Booking</p>
          <h2 className="section-title mt-3 text-3xl sm:text-4xl lg:text-5xl">{t.contact.title}</h2>
          <div className="hairline mt-5 max-w-md" />
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
          <div>
            <div className="flex flex-wrap gap-2" role="group" aria-label={t.contact.title}>
              {INTENTS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setIntent(key);
                    setSuccess(false);
                  }}
                  className={`focus-ring rounded-sm border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] ${
                    intent === key
                      ? "border-[var(--czerwony)] bg-[var(--czerwony)] text-white"
                      : "border-[var(--obramowanie)] bg-[var(--bialy)] text-[var(--tekst-pomocniczy)]"
                  }`}
                  aria-pressed={intent === key}
                >
                  {intentLabels[key]}
                </button>
              ))}
            </div>

            {success ? (
              <div
                className="mt-8 rounded-sm border border-[var(--sukces)] bg-[var(--bialy)] p-6"
                role="status"
              >
                <p className="font-serif text-xl text-[var(--sukces)]">{t.contact.success}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={copyBrief}
                    className="focus-ring font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--czerwony)] hover:underline"
                  >
                    {copied ? t.epk.copied : t.contact.copyBrief}
                  </button>
                  <a
                    href={mailto}
                    className="focus-ring font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--czerwony)] hover:underline"
                  >
                    {t.contact.openMailto}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="relative mt-8 space-y-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1 block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--tekst-pomocniczy)]"
                  >
                    {t.contact.name}
                  </label>
                  <input
                    id="contact-name"
                    required
                    minLength={2}
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1 block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--tekst-pomocniczy)]"
                  >
                    {t.contact.email}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-project"
                    className="mb-1 block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--tekst-pomocniczy)]"
                  >
                    {t.contact.project}
                  </label>
                  <input
                    id="contact-project"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-city"
                    className="mb-1 block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--tekst-pomocniczy)]"
                  >
                    {t.contact.cityDate}
                  </label>
                  <input
                    id="contact-city"
                    value={cityDate}
                    onChange={(e) => setCityDate(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1 block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--tekst-pomocniczy)]"
                  >
                    {t.contact.message}
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    minLength={10}
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`${inputClass} resize-y`}
                  />
                </div>
                {errorMessage ? (
                  <p className="text-sm text-[var(--blad)]" role="alert">
                    {errorMessage}
                  </p>
                ) : null}
                <button type="submit" disabled={submitting} className="btn-primary disabled:opacity-60">
                  {t.contact.send}
                </button>
              </form>
            )}
          </div>

          <Reveal delay={0.1}>
            <aside className="editorial-card h-fit p-6 sm:p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--czerwony)]">
                {lang === "pl" ? "Bezpośrednio" : "Direct"}
              </p>
              <a
                href={`mailto:${settings.booking_email}`}
                className="focus-ring mt-3 block break-all font-serif text-2xl text-[var(--czarny)] hover:text-[var(--czerwony)]"
              >
                {settings.booking_email}
              </a>
              <p className="mt-3 text-[0.95rem] text-[var(--tekst-pomocniczy)]">
                {pickLocalized(lang, settings.management_line_pl, settings.management_line_en)}
              </p>
              <p className="mt-2 text-[0.95rem] text-[var(--tekst-pomocniczy)]">
                {pickCity(lang, settings)}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--tekst-pomocniczy)]">
                {pickLocalized(lang, settings.contract_note_pl, settings.contract_note_en)}
              </p>
              <ul className="mt-6 space-y-2 border-t border-[var(--obramowanie)] pt-5">
                <li>
                  <Link
                    href="/rider"
                    className="focus-ring inline-flex text-[0.95rem] font-medium text-[var(--czarny)] underline-offset-4 hover:text-[var(--czerwony)] hover:underline"
                  >
                    {t.footer.rider}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/press-kit"
                    className="focus-ring inline-flex text-[0.95rem] font-medium text-[var(--czarny)] underline-offset-4 hover:text-[var(--czerwony)] hover:underline"
                  >
                    {t.footer.pressKit}
                  </Link>
                </li>
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex text-[0.95rem] font-medium text-[var(--czarny)] underline-offset-4 hover:text-[var(--czerwony)] hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function pickCity(lang: "pl" | "en", settings: SiteSettings) {
  return lang === "en"
    ? settings.city_country_en || settings.city_country_pl || "Gdańsk, Poland"
    : settings.city_country_pl || "Gdańsk, Polska";
}
