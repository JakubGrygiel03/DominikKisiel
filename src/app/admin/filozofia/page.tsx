"use client";

import { useCallback, useState } from "react";
import { Trash2 } from "lucide-react";
import { deleteNewsletterById, patchSettings, type CmsStoreResponse } from "@/lib/cms/cms-client";
import { emitCmsRefresh } from "@/components/admin/AdminShell";
import { LocalizedInput, LocalizedTextarea } from "@/components/admin/fields";
import { useRegisterAdminSave } from "@/components/admin/AdminSaveContext";
import { useCmsStore } from "@/components/admin/useCmsStore";
import { AdminButton, AdminCard, AdminInput, AdminLabel, AdminToast } from "@/components/admin/ui";
export default function AdminPhilosophyPage() {
  const { data, loading, reload } = useCmsStore();
  if (loading || !data) {
    return <p className="text-sm text-tekst-pomocniczy">Ładowanie…</p>;
  }
  return (
    <AdminPhilosophyEditor key={data.settings.updated_at} data={data} reload={reload} />
  );
}

function AdminPhilosophyEditor({
  data,
  reload,
}: {
  data: CmsStoreResponse;
  reload: () => Promise<void>;
}) {
  const [settings, setSettings] = useState(() => structuredClone(data.settings));
  const [subs, setSubs] = useState(() => [...data.newsletter]);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const save = useCallback(async () => {
    if (!settings) return;
    setBusy(true);
    try {
      await patchSettings(settings);
      setToast("Zapisano.");
      await reload();
      emitCmsRefresh();
    } catch {
      setToast("Błąd zapisu.");
    } finally {
      setBusy(false);
    }
  }, [settings, reload]);

  useRegisterAdminSave({ onPublish: save, publishLabel: "Opublikuj zmiany", busy });

  function exportCsv() {
    const rows = [
      ["email", "lang", "source", "created_at"],
      ...subs.map((s) => [s.email, s.lang, s.source, s.created_at]),
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "newsletter-dominik-kisiel.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function removeSub(id: string) {
    if (!confirm("Usunąć subskrybenta?")) return;
    await deleteNewsletterById(id);
    setSubs((l) => l.filter((s) => s.id !== id));
    emitCmsRefresh();
  }

  return (
    <div className="space-y-6">
      {toast ? <AdminToast message={toast} tone={toast.includes("Błąd") ? "err" : "ok"} /> : null}

      <AdminCard title="Filozofia i edukacja">
        <LocalizedInput
          label="Nagłówek"
          valuePl={settings.philosophy_heading_pl}
          valueEn={settings.philosophy_heading_en}
          onChangePl={(v) => setSettings({ ...settings, philosophy_heading_pl: v })}
          onChangeEn={(v) => setSettings({ ...settings, philosophy_heading_en: v })}
        />
        <div className="mt-4">
          <LocalizedTextarea
            label="Akapit 1"
            valuePl={settings.philosophy_p1_pl}
            valueEn={settings.philosophy_p1_en}
            onChangePl={(v) => setSettings({ ...settings, philosophy_p1_pl: v })}
            onChangeEn={(v) => setSettings({ ...settings, philosophy_p1_en: v })}
            rows={5}
          />
        </div>
        <div className="mt-4">
          <LocalizedTextarea
            label="Akapit 2"
            valuePl={settings.philosophy_p2_pl}
            valueEn={settings.philosophy_p2_en}
            onChangePl={(v) => setSettings({ ...settings, philosophy_p2_pl: v })}
            onChangeEn={(v) => setSettings({ ...settings, philosophy_p2_en: v })}
            rows={5}
          />
        </div>
      </AdminCard>

      <AdminCard title="Patronite">
        <LocalizedInput
          label="Tytuł"
          valuePl={settings.patronite_title_pl}
          valueEn={settings.patronite_title_en}
          onChangePl={(v) => setSettings({ ...settings, patronite_title_pl: v })}
          onChangeEn={(v) => setSettings({ ...settings, patronite_title_en: v })}
        />
        <div className="mt-4">
          <LocalizedTextarea
            label="Opis"
            valuePl={settings.patronite_description_pl}
            valueEn={settings.patronite_description_en}
            onChangePl={(v) => setSettings({ ...settings, patronite_description_pl: v })}
            onChangeEn={(v) => setSettings({ ...settings, patronite_description_en: v })}
            rows={3}
          />
        </div>
        <div className="mt-4">
          <AdminLabel>URL</AdminLabel>
          <AdminInput
            value={settings.patronite_url}
            onChange={(e) => setSettings({ ...settings, patronite_url: e.target.value })}
          />
        </div>
      </AdminCard>

      <AdminCard title="Newsletter">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm text-tekst-pomocniczy">{subs.length} subskrybentów</p>
          <AdminButton variant="secondary" onClick={exportCsv}>
            Eksportuj CSV
          </AdminButton>
        </div>
        <ul className="divide-y divide-[var(--obramowanie)]">
          {subs.map((s) => (
            <li key={s.id} className="flex items-center justify-between gap-3 py-2 text-sm">
              <div>
                <div>{s.email}</div>
                <div className="font-mono text-[10px] text-tekst-pomocniczy">
                  {s.lang} · {s.created_at}
                </div>
              </div>
              <button type="button" onClick={() => void removeSub(s.id)} className="text-blad" aria-label="Usuń">
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
          {subs.length === 0 ? (
            <li className="py-4 text-sm text-tekst-pomocniczy">Brak zapisów.</li>
          ) : null}
        </ul>
      </AdminCard>
    </div>
  );
}
