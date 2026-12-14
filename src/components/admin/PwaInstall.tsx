"use client";

import { Download, Share } from "lucide-react";
import { useEffect, useState } from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function isIos() {
  if (typeof navigator === "undefined") return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

function isStandalone() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    // iOS Safari
    ("standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone))
  );
}

export function PwaRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const register = () => {
      void navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
        /* ignore — HTTPS / localhost required */
      });
    };
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
  }, []);

  return null;
}

export function PwaInstallButton({ compact = false }: { compact?: boolean }) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [iosHint, setIosHint] = useState(false);

  useEffect(() => {
    setInstalled(isStandalone());

    const onBip = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
    };

    window.addEventListener("beforeinstallprompt", onBip);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBip);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed) return null;

  async function onInstall() {
    if (deferred) {
      await deferred.prompt();
      const choice = await deferred.userChoice;
      if (choice.outcome === "accepted") {
        setInstalled(true);
      }
      setDeferred(null);
      return;
    }
    if (isIos()) {
      setIosHint((v) => !v);
      return;
    }
    setIosHint((v) => !v);
  }

  // Compact topbar: only when browser is ready to install (or iOS hint flow).
  if (compact && !deferred && !isIos()) return null;

  return (
    <div className={compact ? "" : "space-y-2"}>
      <button
        type="button"
        onClick={() => void onInstall()}
        className={
          compact
            ? "focus-ring inline-flex items-center gap-2 rounded-lg border border-[var(--obramowanie)] bg-[var(--bialy)] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--czarny)] transition hover:border-[var(--czerwony)]"
            : "focus-ring flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-[var(--papier)] transition hover:bg-[rgba(250,243,229,0.08)]"
        }
      >
        {isIos() ? <Share className="h-4 w-4 shrink-0" /> : <Download className="h-4 w-4 shrink-0" />}
        {compact ? "Zainstaluj" : "Zainstaluj aplikację (PWA)"}
      </button>
      {iosHint || (!compact && !deferred && !isIos()) ? (
        <p
          className={
            compact
              ? "max-w-[14rem] text-[11px] leading-snug text-[var(--tekst-pomocniczy)]"
              : "px-3 text-[11px] leading-snug text-[var(--tekst-ciemne-muted)]"
          }
        >
          {isIos()
            ? "Na iPhone: Udostępnij → „Dodaj do ekranu początkowego”."
            : deferred
              ? null
              : "Chrome/Edge: ikona instalacji w pasku adresu albo menu ⋮ → „Zainstaluj aplikację”. Działa na HTTPS i localhost."}
        </p>
      ) : null}
    </div>
  );
}
