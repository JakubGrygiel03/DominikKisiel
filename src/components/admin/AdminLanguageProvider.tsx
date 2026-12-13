"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Lang } from "@/lib/cms/types";

type AdminLanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  langLabel: string;
};

const AdminLanguageContext = createContext<AdminLanguageContextValue | null>(null);

export function AdminLanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("pl");
  const value = useMemo(
    () => ({
      lang,
      setLang,
      langLabel: lang === "pl" ? "PL" : "EN",
    }),
    [lang],
  );
  return (
    <AdminLanguageContext.Provider value={value}>{children}</AdminLanguageContext.Provider>
  );
}

export function useAdminLanguage() {
  const ctx = useContext(AdminLanguageContext);
  if (!ctx) throw new Error("useAdminLanguage must be used within AdminLanguageProvider");
  return ctx;
}

export function localizedField(base: string, lang: Lang): `${string}_pl` | `${string}_en` {
  return `${base}_${lang}` as `${string}_pl` | `${string}_en`;
}