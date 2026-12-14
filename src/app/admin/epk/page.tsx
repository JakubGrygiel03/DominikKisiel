"use client";

import { useCallback, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { cmsNewId, patchSettings, type CmsStoreResponse } from "@/lib/cms/cms-client";
import { emitCmsRefresh } from "@/components/admin/AdminShell";
import { LocalizedTextarea } from "@/components/admin/fields";
import { useAdminLanguage } from "@/components/admin/AdminLanguageProvider";
import { useRegisterAdminSave } from "@/components/admin/AdminSaveContext";
import { useCmsStore } from "@/components/admin/useCmsStore";
import {
  AdminButton,
  AdminCard,
  AdminInput,
  AdminLabel,
  AdminToast,
} from "@/components/admin/ui";
export default function AdminEpkPage() {
  const { data, loading, reload } = useCmsStore();
  if (loading || !data) {
    return <p className="text-sm text-tekst-pomocniczy">Ładowanie…</p>;
  }
  return <AdminEpkEditor key={data.settings.updated_at} data={data} reload={reload} />;
}

function AdminEpkEditor({
  data,
  reload,
}: {
  data: CmsStoreResponse;
  reload: () => Promise<void>;
}) {
  const [settings, setSettings] = useState(() => structuredClone(data.settings));
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const { lang } = useAdminLanguage();

  const save = useCallback(async () => {
    if (!settings) return;
    setBusy(true);
    setToast(null);
    try {
      await patchSettings(settings);
      setToast("EPK zapisane.");
      await reload();
      emitCmsRefresh();
    } catch {
      setToast("Błąd zapisu.");
    } finally {
      setBusy(false);
    }
  }, [settings, reload]);

  useRegisterAdminSave({ onPublish: save, busy });

  const shortLen = lang === "pl" ? settings.bio_short_pl.length : settings.bio_short_en.length;
  const longLen = lang === "pl" ? settings.bio_long_pl.length : settings.bio_long_en.length;

  return (
    <div className="space-y-6">
      {toast ? <AdminToast message={toast} tone={toast.includes("Błąd") ? "err" : "ok"} /> : null}

      <AdminCard title="Biografie (EPK)">
        <p className="mb-3 text-xs text-tekst-pomocniczy">
          Krótka: {shortLen} znaków · Długa: {longLen} znaków ({lang.toUpperCase()})
        </p>
        <LocalizedTextarea
          label="Bio krótkie"
          valuePl={settings.bio_short_pl}
          valueEn={settings.bio_short_en}
          onChangePl={(v) => setSettings({ ...settings, bio_short_pl: v })}
          onChangeEn={(v) => setSettings({ ...settings, bio_short_en: v })}
          rows={4}
        />
        <div className="mt-4">
          <LocalizedTextarea
            label="Bio długie"
            valuePl={settings.bio_long_pl}
            valueEn={settings.bio_long_en}
            onChangePl={(v) => setSettings({ ...settings, bio_long_pl: v })}
            onChangeEn={(v) => setSettings({ ...settings, bio_long_en: v })}
            rows={10}
          />
        </div>
      </AdminCard>

      <AdminCard title="Rider — checklista">
        {settings.rider_items
          .slice()
          .sort((a, b) => a.sort_order - b.sort_order)
          .map((item) => (
            <div key={item.id} className="mb-2 flex gap-2">
              <AdminInput
                value={lang === "pl" ? item.text_pl : item.text_en}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    rider_items: settings.rider_items.map((r) =>
                      r.id === item.id
                        ? lang === "pl"
                          ? { ...r, text_pl: e.target.value }
                          : { ...r, text_en: e.target.value }
                        : r,
                    ),
                  })
                }
              />
              <AdminButton
                variant="ghost"
                onClick={() =>
                  setSettings({
                    ...settings,
                    rider_items: settings.rider_items.filter((r) => r.id !== item.id),
                  })
                }
              >
                <Trash2 className="h-4 w-4" />
              </AdminButton>
            </div>
          ))}
        <AdminButton
          variant="secondary"
          onClick={() =>
            setSettings({
              ...settings,
              rider_items: [
                ...settings.rider_items,
                { id: cmsNewId("rider"), text_pl: "", text_en: "", sort_order: settings.rider_items.length },
              ],
            })
          }
        >
          <Plus className="h-4 w-4" /> Punkt ridera
        </AdminButton>
      </AdminCard>

      <AdminCard title="Pliki EPK">
        <FileUrl
          label="Rider PDF URL"
          value={settings.rider_pdf_url}
          onChange={(v) => setSettings({ ...settings, rider_pdf_url: v })}
        />
        <FileUrl
          label="Zdjęcia prasowe URL"
          value={settings.press_photos_url}
          onChange={(v) => setSettings({ ...settings, press_photos_url: v })}
        />
        <FileUrl
          label="Kredyt zdjęć"
          value={settings.press_photos_credit}
          onChange={(v) => setSettings({ ...settings, press_photos_credit: v })}
        />
      </AdminCard>

      <AdminCard title="Nagrody">
        {settings.awards.map((a) => (
          <div key={a.id} className="mb-2 flex gap-2">
            <AdminInput
              value={lang === "pl" ? a.text_pl : a.text_en}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  awards: settings.awards.map((x) =>
                    x.id === a.id
                      ? lang === "pl"
                        ? { ...x, text_pl: e.target.value }
                        : { ...x, text_en: e.target.value }
                      : x,
                  ),
                })
              }
            />
            <AdminButton
              variant="ghost"
              onClick={() =>
                setSettings({
                  ...settings,
                  awards: settings.awards.filter((x) => x.id !== a.id),
                })
              }
            >
              <Trash2 className="h-4 w-4" />
            </AdminButton>
          </div>
        ))}
        <AdminButton
          variant="secondary"
          onClick={() =>
            setSettings({
              ...settings,
              awards: [...settings.awards, { id: cmsNewId("awd"), text_pl: "", text_en: "" }],
            })
          }
        >
          <Plus className="h-4 w-4" /> Nagroda
        </AdminButton>
      </AdminCard>

      <AdminCard title="Media / wzmianki">
        {settings.media_mentions.map((m) => (
          <div key={m.id} className="mb-3 space-y-2 rounded-lg border border-[var(--obramowanie)] p-3">
            <AdminInput
              placeholder="Outlet"
              value={m.outlet}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  media_mentions: settings.media_mentions.map((x) =>
                    x.id === m.id ? { ...x, outlet: e.target.value } : x,
                  ),
                })
              }
            />
            <AdminInput
              placeholder="Tytuł"
              value={lang === "pl" ? m.title_pl : m.title_en}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  media_mentions: settings.media_mentions.map((x) =>
                    x.id === m.id
                      ? lang === "pl"
                        ? { ...x, title_pl: e.target.value }
                        : { ...x, title_en: e.target.value }
                      : x,
                  ),
                })
              }
            />
            <AdminInput
              placeholder="URL"
              value={m.url}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  media_mentions: settings.media_mentions.map((x) =>
                    x.id === m.id ? { ...x, url: e.target.value } : x,
                  ),
                })
              }
            />
            <AdminButton
              variant="ghost"
              onClick={() =>
                setSettings({
                  ...settings,
                  media_mentions: settings.media_mentions.filter((x) => x.id !== m.id),
                })
              }
            >
              Usuń
            </AdminButton>
          </div>
        ))}
        <AdminButton
          variant="secondary"
          onClick={() =>
            setSettings({
              ...settings,
              media_mentions: [
                ...settings.media_mentions,
                { id: cmsNewId("media"), outlet: "", title_pl: "", title_en: "", url: "" },
              ],
            })
          }
        >
          <Plus className="h-4 w-4" /> Wzmianka
        </AdminButton>
      </AdminCard>

      <AdminCard title="Cytaty (autoryzowane)">
        {settings.press_quotes.map((q) => (
          <div key={q.id} className="mb-2 space-y-2">
            <AdminInput
              placeholder="Cytat"
              value={lang === "pl" ? q.quote_pl : q.quote_en}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  press_quotes: settings.press_quotes.map((x) =>
                    x.id === q.id
                      ? lang === "pl"
                        ? { ...x, quote_pl: e.target.value }
                        : { ...x, quote_en: e.target.value }
                      : x,
                  ),
                })
              }
            />
            <AdminInput
              placeholder="Źródło"
              value={q.source}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  press_quotes: settings.press_quotes.map((x) =>
                    x.id === q.id ? { ...x, source: e.target.value } : x,
                  ),
                })
              }
            />
            <AdminButton
              variant="ghost"
              onClick={() =>
                setSettings({
                  ...settings,
                  press_quotes: settings.press_quotes.filter((x) => x.id !== q.id),
                })
              }
            >
              Usuń
            </AdminButton>
          </div>
        ))}
        <AdminButton
          variant="secondary"
          onClick={() =>
            setSettings({
              ...settings,
              press_quotes: [
                ...settings.press_quotes,
                { id: cmsNewId("quote"), quote_pl: "", quote_en: "", source: "" },
              ],
            })
          }
        >
          <Plus className="h-4 w-4" /> Cytat
        </AdminButton>
      </AdminCard>
    </div>
  );
}

function FileUrl({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="mb-3">
      <AdminLabel>{label}</AdminLabel>
      <AdminInput value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}