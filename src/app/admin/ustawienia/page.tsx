"use client";

import { useCallback, useState } from "react";
import { patchSettings, type CmsStoreResponse } from "@/lib/cms/cms-client";
import { emitCmsRefresh } from "@/components/admin/AdminShell";
import { LocalizedInput, LocalizedTextarea } from "@/components/admin/fields";
import { useRegisterAdminSave } from "@/components/admin/AdminSaveContext";
import { useCmsStore } from "@/components/admin/useCmsStore";
import { AdminCard, AdminInput, AdminLabel, AdminToast } from "@/components/admin/ui";
import type { SiteSettings } from "@/lib/cms/types";

export default function AdminSettingsPage() {
  const { data, loading, reload } = useCmsStore();
  if (loading || !data) {
    return <p className="text-sm text-tekst-pomocniczy">Ładowanie…</p>;
  }
  return (
    <AdminSettingsEditor key={data.settings.updated_at} data={data} reload={reload} />
  );
}

function AdminSettingsEditor({
  data,
  reload,
}: {
  data: CmsStoreResponse;
  reload: () => Promise<void>;
}) {
  const [settings, setSettings] = useState(() => structuredClone(data.settings));
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const save = useCallback(async () => {
    if (!settings) return;
    setBusy(true);
    try {
      await patchSettings(settings);
      setToast("Ustawienia zapisane.");
      await reload();
      emitCmsRefresh();
    } catch {
      setToast("Błąd zapisu.");
    } finally {
      setBusy(false);
    }
  }, [settings, reload]);

  useRegisterAdminSave({ onPublish: save, publishLabel: "Opublikuj zmiany", busy });

  const field = (key: keyof SiteSettings, label: string) => (
    <div key={String(key)}>
      <AdminLabel>{label}</AdminLabel>
      <AdminInput
        value={String(settings[key] ?? "")}
        onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
      />
    </div>
  );

  return (
    <div className="space-y-6">
      {toast ? <AdminToast message={toast} tone={toast.includes("Błąd") ? "err" : "ok"} /> : null}

      <AdminCard title="Kontakt">
        <div className="grid gap-3 sm:grid-cols-2">
          {field("booking_email", "E-mail bookingowy")}
          <LocalizedInput
            label="Miasto / kraj"
            valuePl={settings.city_country_pl}
            valueEn={settings.city_country_en}
            onChangePl={(v) => setSettings({ ...settings, city_country_pl: v })}
            onChangeEn={(v) => setSettings({ ...settings, city_country_en: v })}
          />
        </div>
      </AdminCard>

      <AdminCard title="Linki zewnętrzne">
        <div className="grid gap-3 sm:grid-cols-2">
          {field("bandcamp_url", "Bandcamp")}
          {field("spotify_url", "Spotify")}
          {field("spotify_embed_url", "Spotify Embed URL")}
          {field("youtube_url", "YouTube")}
          {field("instagram_url", "Instagram")}
          {field("facebook_url", "Facebook")}
          {field("patronite_url", "Patronite")}
        </div>
      </AdminCard>

      <AdminCard title="SEO">
        <LocalizedInput
          label="Title"
          valuePl={settings.seo_title_pl}
          valueEn={settings.seo_title_en}
          onChangePl={(v) => setSettings({ ...settings, seo_title_pl: v })}
          onChangeEn={(v) => setSettings({ ...settings, seo_title_en: v })}
        />
        <div className="mt-4">
          <LocalizedTextarea
            label="Description"
            valuePl={settings.seo_description_pl}
            valueEn={settings.seo_description_en}
            onChangePl={(v) => setSettings({ ...settings, seo_description_pl: v })}
            onChangeEn={(v) => setSettings({ ...settings, seo_description_en: v })}
            rows={3}
          />
        </div>
      </AdminCard>

      <AdminCard title="Status środowiska">
        <ul className="space-y-2 text-sm">
          <li>
            Tryb:{" "}
            <strong className="text-czerwony">
              {data.meta.authMode === "demo" ? "Lokalny / Demo" : "Supabase"}
            </strong>
          </li>
          <li>Supabase: {data.meta.supabase ? "skonfigurowany" : "brak kluczy (.env)"}</li>
          <li>Resend: {data.meta.resend ? "aktywny" : "wyłączony (demo fallback)"}</li>
        </ul>
      </AdminCard>
    </div>
  );
}
