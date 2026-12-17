"use client";

import { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import { Disc3, Inbox, Music2, Users } from "lucide-react";
import { patchSettings, uploadFile, type CmsStoreResponse } from "@/lib/cms/cms-client";
import { emitCmsRefresh } from "@/components/admin/AdminShell";
import { LocalizedInput, LocalizedTextarea } from "@/components/admin/fields";
import { useRegisterAdminSave } from "@/components/admin/AdminSaveContext";
import { useCmsStore } from "@/components/admin/useCmsStore";
import {
  AdminButton,
  AdminCard,
  AdminInput,
  AdminLabel,
  AdminToast,
} from "@/components/admin/ui";
export default function AdminDashboardPage() {
  const { data, loading, error, reload } = useCmsStore();
  if (loading || !data) {
    return <p className="text-sm text-tekst-pomocniczy">{error || "Ładowanie pulpitu…"}</p>;
  }
  return (
    <AdminDashboardEditor key={data.settings.updated_at} data={data} reload={reload} />
  );
}

function AdminDashboardEditor({
  data,
  reload,
}: {
  data: CmsStoreResponse;
  reload: () => Promise<void>;
}) {
  const [settings, setSettings] = useState(() => structuredClone(data.settings));
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<{ tone: "ok" | "err"; msg: string } | null>(null);

  const featuredAlbum = useMemo(() => {
    return data.albums.find((a) => a.is_featured_hero) ?? data.albums[0];
  }, [data.albums]);

  const save = useCallback(async () => {
    if (!settings) return;
    setBusy(true);
    setToast(null);
    try {
      await patchSettings(settings);
      setToast({ tone: "ok", msg: "Zmiany opublikowane na stronie." });
      await reload();
      emitCmsRefresh();
    } catch {
      setToast({ tone: "err", msg: "Zapis nie powiódł się." });
    } finally {
      setBusy(false);
    }
  }, [settings, reload]);

  useRegisterAdminSave({
    onPublish: save,
    publishLabel: "Opublikuj zmiany",
    busy,
  });

  async function onPortraitUpload(file: File) {
    try {
      const url = await uploadFile(file);
      setSettings((s) => ({ ...s, portrait_url: url }));
      setToast({ tone: "ok", msg: "Portret wgrany." });
    } catch (err) {
      setToast({
        tone: "err",
        msg: err instanceof Error ? err.message : "Błąd uploadu portretu.",
      });
    }
  }

  const metrics = [
    { label: "Projekty", value: data.projects.length, icon: Music2 },
    { label: "Albumy", value: data.albums.length, icon: Disc3 },
    { label: "Zapytania", value: data.inquiries.length, icon: Inbox },
    { label: "Newsletter", value: data.newsletter.length, icon: Users },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <AdminCard key={m.label} className="!p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[0.65rem] uppercase text-tekst-pomocniczy">{m.label}</p>
                  <p className="font-serif text-3xl mt-1">{m.value}</p>
                </div>
                <Icon className="h-5 w-5 text-czerwony/70" />
              </div>
            </AdminCard>
          );
        })}
      </div>

      {toast ? <AdminToast message={toast.msg} tone={toast.tone} /> : null}

      <AdminCard title="Hero">
        <div className="grid gap-4 md:grid-cols-2">
          <LocalizedInput
            label="Eyebrow"
            valuePl={settings.hero_eyebrow_pl}
            valueEn={settings.hero_eyebrow_en}
            onChangePl={(v) => setSettings({ ...settings, hero_eyebrow_pl: v })}
            onChangeEn={(v) => setSettings({ ...settings, hero_eyebrow_en: v })}
          />
          <LocalizedInput
            label="Tytuł"
            valuePl={settings.hero_title_pl}
            valueEn={settings.hero_title_en}
            onChangePl={(v) => setSettings({ ...settings, hero_title_pl: v })}
            onChangeEn={(v) => setSettings({ ...settings, hero_title_en: v })}
          />
        </div>
        <div className="mt-4">
          <LocalizedTextarea
            label="Podtytuł"
            valuePl={settings.hero_subtitle_pl}
            valueEn={settings.hero_subtitle_en}
            onChangePl={(v) => setSettings({ ...settings, hero_subtitle_pl: v })}
            onChangeEn={(v) => setSettings({ ...settings, hero_subtitle_en: v })}
            rows={3}
          />
        </div>
      </AdminCard>

      <AdminCard title="Premiera / Featured release">
        <div className="grid gap-4 md:grid-cols-2">
          <LocalizedInput
            label="Etykieta premiery"
            valuePl={settings.featured_release_label_pl}
            valueEn={settings.featured_release_label_en}
            onChangePl={(v) => setSettings({ ...settings, featured_release_label_pl: v })}
            onChangeEn={(v) => setSettings({ ...settings, featured_release_label_en: v })}
          />
          <VerificationField label="Album wyróżniony w Hero">
            <p className="text-sm">{featuredAlbum?.title ?? "—"}</p>
            <p className="text-xs text-tekst-pomocniczy mt-1">
              Ustaw flagę „w hero” w sekcji Dyskografia.
            </p>
          </VerificationField>
        </div>
        <label className="mt-4 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={settings.featured_release_visible}
            onChange={(e) =>
              setSettings({ ...settings, featured_release_visible: e.target.checked })
            }
            className="accent-[var(--czerwony)]"
          />
          Pokaż kartę premiery na stronie głównej
        </label>
      </AdminCard>

      <AdminCard title="Portret 3:4">
        <div className="grid gap-4 md:grid-cols-[160px_1fr]">
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-[var(--obramowanie)] bg-powierzchnia-ciepla">
            {settings.portrait_url ? (
              <Image
                src={settings.portrait_url}
                alt="Portret"
                fill
                className="object-cover"
                unoptimized={settings.portrait_url.startsWith("data:")}
              />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-tekst-pomocniczy px-3 text-center">
                Brak zdjęcia — wgraj plik
              </div>
            )}
          </div>
          <div className="space-y-3">
            <div>
              <AdminLabel>Plik portretu</AdminLabel>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void onPortraitUpload(f);
                }}
                className="text-sm"
              />
            </div>
            <LocalizedInput
              label="Podpis"
              valuePl={settings.portrait_caption_pl}
              valueEn={settings.portrait_caption_en}
              onChangePl={(v) => setSettings({ ...settings, portrait_caption_pl: v })}
              onChangeEn={(v) => setSettings({ ...settings, portrait_caption_en: v })}
            />
            <div>
              <AdminLabel>Rok / kredyt</AdminLabel>
              <AdminInput
                value={settings.portrait_year}
                onChange={(e) => setSettings({ ...settings, portrait_year: e.target.value })}
              />
            </div>
          </div>
        </div>
      </AdminCard>

      <AdminButton onClick={() => void save()} disabled={busy} className="md:hidden">
        Opublikuj zmiany
      </AdminButton>
    </div>
  );
}

function VerificationField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <AdminLabel>{label}</AdminLabel>
      {children}
    </div>
  );
}