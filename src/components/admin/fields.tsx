"use client";

import { useAdminLanguage } from "./AdminLanguageProvider";
import { AdminLabel, AdminTextarea, AdminInput } from "./ui";

export function LocalizedTextarea({
  label,
  valuePl,
  valueEn,
  onChangePl,
  onChangeEn,
  rows = 4,
}: {
  label: string;
  valuePl: string;
  valueEn: string;
  onChangePl: (v: string) => void;
  onChangeEn: (v: string) => void;
  rows?: number;
}) {
  const { lang } = useAdminLanguage();
  const value = lang === "pl" ? valuePl : valueEn;
  const onChange = lang === "pl" ? onChangePl : onChangeEn;

  return (
    <div>
      <AdminLabel>
        {label} ({lang.toUpperCase()})
      </AdminLabel>
      <AdminTextarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function LocalizedInput({
  label,
  valuePl,
  valueEn,
  onChangePl,
  onChangeEn,
}: {
  label: string;
  valuePl: string;
  valueEn: string;
  onChangePl: (v: string) => void;
  onChangeEn: (v: string) => void;
}) {
  const { lang } = useAdminLanguage();
  const value = lang === "pl" ? valuePl : valueEn;
  const onChange = lang === "pl" ? onChangePl : onChangeEn;

  return (
    <div>
      <AdminLabel>
        {label} ({lang.toUpperCase()})
      </AdminLabel>
      <AdminInput value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}