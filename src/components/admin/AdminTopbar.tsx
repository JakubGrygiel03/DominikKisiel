"use client";

import { Menu } from "lucide-react";
import { useAdminLanguage } from "./AdminLanguageProvider";
import { useAdminSave } from "./AdminSaveContext";
import { PwaInstallButton } from "./PwaInstall";
import { AdminButton } from "./ui";

const BREADCRUMB: Record<string, string> = {
  "/admin": "Pulpit",
  "/admin/projekty": "Projekty",
  "/admin/koncerty": "Koncerty",
  "/admin/dyskografia": "Dyskografia",
  "/admin/filozofia": "Filozofia",
  "/admin/epk": "EPK",
  "/admin/zapytania": "Zapytania",
  "/admin/ustawienia": "Ustawienia",
};

export function AdminTopbar({
  pathname,
  onOpenDrawer,
}: {
  pathname: string;
  onOpenDrawer: () => void;
}) {
  const { lang, setLang } = useAdminLanguage();
  const save = useAdminSave();

  const crumb = BREADCRUMB[pathname] ?? "Studio CMS";

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-[var(--obramowanie)] bg-bialy/95 backdrop-blur px-4 md:px-6">
      <button
        type="button"
        onClick={onOpenDrawer}
        className="md:hidden rounded-lg border border-[var(--obramowanie)] p-2 focus-ring"
        aria-label="Menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="min-w-0 flex-1">
        <p className="font-mono text-[0.65rem] uppercase tracking-wider text-tekst-pomocniczy">
          Studio CMS
        </p>
        <p className="font-serif text-lg leading-tight text-czarny truncate">{crumb}</p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <PwaInstallButton compact />
        <div
          className="flex rounded-lg border border-[var(--obramowanie)] p-0.5 text-xs font-mono"
          role="group"
          aria-label="Język edycji"
        >
          {(["pl", "en"] as const).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLang(code)}
              className={`px-2.5 py-1 rounded-md transition focus-ring ${
                lang === code ? "bg-czerwony text-white" : "text-tekst-pomocniczy"
              }`}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>

        {save.onSaveDraft ? (
          <AdminButton
            variant="secondary"
            disabled={save.busy}
            onClick={() => void save.onSaveDraft?.()}
            className="hidden sm:inline-flex"
          >
            {save.saveDraftLabel ?? "Zapisz szkic"}
          </AdminButton>
        ) : null}
        {save.onPublish ? (
          <AdminButton disabled={save.busy} onClick={() => void save.onPublish?.()}>
            {save.publishLabel ?? "Opublikuj zmiany"}
          </AdminButton>
        ) : null}
      </div>
    </header>
  );
}