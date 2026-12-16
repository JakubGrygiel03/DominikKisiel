"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useCallback, useState } from "react";
import { patchSettings, type CmsStoreResponse } from "@/lib/cms/cms-client";
import { emitCmsRefresh } from "@/components/admin/AdminShell";
import { LocalizedInput, LocalizedTextarea } from "@/components/admin/fields";
import { useRegisterAdminSave } from "@/components/admin/AdminSaveContext";
import { useCmsStore } from "@/components/admin/useCmsStore";
import { AdminButton, AdminCard, AdminInput, AdminLabel, AdminToast } from "@/components/admin/ui";
import type { SiteSettings } from "@/lib/cms/types";
import {
  DEFAULT_SECTION_ORDER,
  normalizeSectionOrder,
  SECTION_LABELS_PL,
  type HomepageSectionId,
} from "@/lib/site/sections";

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
  const [settings, setSettings] = useState(() => {
    const clone = structuredClone(data.settings);
    clone.section_order = normalizeSectionOrder(clone.section_order);
    return clone;
  });
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const sectionOrder = normalizeSectionOrder(settings.section_order);

  const moveSection = (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= sectionOrder.length) return;
    const next = [...sectionOrder];
    const [item] = next.splice(index, 1);
    next.splice(nextIndex, 0, item);
    setSettings({ ...settings, section_order: next });
  };

  const save = useCallback(async () => {
    if (!settings) return;
    setBusy(true);
    try {
      await patchSettings({
        ...settings,
        section_order: normalizeSectionOrder(settings.section_order),
      });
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

      <AdminCard title="Kolejność sekcji na stronie głównej">
        <p className="mb-4 text-sm leading-relaxed text-tekst-pomocniczy">
          Ustaw kolejność bloków na <code className="font-mono text-[11px]">/</code>. Nawigacja
          dopasuje się automatycznie. Stopka i menu górne zostają na miejscu.
        </p>
        <ol className="space-y-2">
          {sectionOrder.map((id, index) => (
            <li
              key={id}
              className="flex items-center gap-3 rounded-lg border border-[var(--obramowanie)] bg-[var(--papier)] px-3 py-2.5"
            >
              <span className="w-6 shrink-0 font-mono text-[11px] font-bold text-tekst-pomocniczy">
                {index + 1}.
              </span>
              <span className="min-w-0 flex-1 text-sm font-semibold text-czarny">
                {SECTION_LABELS_PL[id as HomepageSectionId]}
              </span>
              <div className="flex shrink-0 gap-1">
                <AdminButton
                  variant="ghost"
                  className="!px-2 !py-1.5"
                  aria-label={`Przenieś w górę: ${SECTION_LABELS_PL[id as HomepageSectionId]}`}
                  disabled={index === 0}
                  onClick={() => moveSection(index, -1)}
                >
                  <ChevronUp className="h-4 w-4" aria-hidden />
                </AdminButton>
                <AdminButton
                  variant="ghost"
                  className="!px-2 !py-1.5"
                  aria-label={`Przenieś w dół: ${SECTION_LABELS_PL[id as HomepageSectionId]}`}
                  disabled={index === sectionOrder.length - 1}
                  onClick={() => moveSection(index, 1)}
                >
                  <ChevronDown className="h-4 w-4" aria-hidden />
                </AdminButton>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-4">
          <AdminButton
            variant="secondary"
            onClick={() =>
              setSettings({ ...settings, section_order: [...DEFAULT_SECTION_ORDER] })
            }
          >
            Przywróć domyślną kolejność
          </AdminButton>
        </div>
      </AdminCard>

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
        <div className="mt-4">
          <LocalizedInput
            label="Management & Booking"
            valuePl={settings.management_line_pl || ""}
            valueEn={settings.management_line_en || ""}
            onChangePl={(v) => setSettings({ ...settings, management_line_pl: v })}
            onChangeEn={(v) => setSettings({ ...settings, management_line_en: v })}
          />
        </div>
        <div className="mt-4">
          <LocalizedTextarea
            label="Uwaga umowna (umowa o dzieło / ZAiKS)"
            valuePl={settings.contract_note_pl || ""}
            valueEn={settings.contract_note_en || ""}
            onChangePl={(v) => setSettings({ ...settings, contract_note_pl: v })}
            onChangeEn={(v) => setSettings({ ...settings, contract_note_en: v })}
            rows={3}
          />
        </div>
      </AdminCard>

      <AdminCard title="Linki zewnętrzne">
        <div className="grid gap-3 sm:grid-cols-2">
          {field("bandcamp_url", "Bandcamp")}
          {field("spotify_url", "Spotify")}
          {field("spotify_embed_url", "Spotify Embed URL")}
          {field("youtube_url", "YouTube — kanał")}
          {field(
            "youtube_video_url",
            "YouTube — wideo w sekcji Odsłuch (wklej link watch / youtu.be)",
          )}
          {field("instagram_url", "Instagram")}
          {field("facebook_url", "Facebook")}
          {field("patronite_url", "Patronite")}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-tekst-pomocniczy">
          Pole wideo w Odsłuchu przyjmuje pełny link YouTube. Po wklejeniu konkretnego filmu
          (np. nadchodzące <em>Live in Kalisz</em>) po prawej stronie `#odsluch` pojawi się
          responsywny odtwarzacz 16:9. Link do kanału `@DominikKisielPiano` działa jako
          fallback CTA.
        </p>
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
