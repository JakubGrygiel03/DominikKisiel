"use client";

import { useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { InquiryIntent, SiteSettings } from "@/lib/cms/types";
import { Reveal } from "./motion";

const INTENTS: InquiryIntent[] = ["booking", "workshops", "media", "collaboration"];

type ContactSectionProps = {
  settings: SiteSettings;
};

export function ContactSection({ settings }: ContactSectionProps) {
  const { lang, t } = useLanguage();
  const [intent, setIntent] = useState<InquiryIntent>("booking");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [projectName, setProjectName] = useState("");
  const [cityDate, setCityDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);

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
    setError(false);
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
        }),
      });
      if (!res.ok) {
        setError(true);
        return;
      }
      setSuccess(true);
    } catch {
      setError(true);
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

  return (
    <section id="kontakt" className="bg-[var(--papier)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <p className="section-eyebrow">{lang === "pl" ? "Booking" : "Booking"}</p>
          <h2 className="section-title mt-3 text-3xl sm:text-4xl lg:text-5xl">{t.contact.title}</h2>
          <div className="hairline mt-8 max-w-md" />
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={t.contact.title}>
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
          <form onSubmit={onSubmit} className="mt-8 max-w-xl space-y-4">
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
            {error ? (
              <p className="text-sm text-[var(--blad)]" role="alert">
                {lang === "pl" ? "Nie udało się wysłać. Spróbuj ponownie." : "Could not send. Try again."}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary disabled:opacity-60"
            >
              {t.contact.send}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}