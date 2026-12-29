"use client";

import { useState, type ReactNode } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function SpotifyConsent({ children }: { children: ReactNode }) {
  const [allowed, setAllowed] = useState(false);
  const { lang } = useLanguage();

  if (allowed) return <>{children}</>;

  return (
    <div className="flex min-h-[352px] flex-col items-center justify-center gap-4 p-6 text-center">
      <p className="max-w-sm text-sm text-[var(--tekst-ciemne-muted)]">
        {lang === "pl"
          ? "Odtwarzacz Spotify zapisuje pliki cookies, więc załaduje się po Twoim kliknięciu."
          : "The Spotify player stores cookies, so it loads after you click."}{" "}
        <a href="/polityka-prywatnosci" className="underline">
          {lang === "pl" ? "Polityka prywatności" : "Privacy policy"}
        </a>
      </p>
      <button
        type="button"
        onClick={() => setAllowed(true)}
        className="focus-ring border border-[var(--ceglany)] px-4 py-2.5 font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--ceglany)]"
      >
        {lang === "pl" ? "Załaduj Spotify" : "Load Spotify"}
      </button>
    </div>
  );
}
