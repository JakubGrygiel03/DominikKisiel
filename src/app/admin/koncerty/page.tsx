"use client";

import { useCallback, useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  cmsNewId,
  deleteConcertById,
  patchSettings,
  putConcerts,
  type CmsStoreResponse,
} from "@/lib/cms/cms-client";
import { emitCmsRefresh } from "@/components/admin/AdminShell";
import { LocalizedTextarea } from "@/components/admin/fields";
import { useRegisterAdminSave } from "@/components/admin/AdminSaveContext";
import { useCmsStore } from "@/components/admin/useCmsStore";
import {
  AdminButton,
  AdminCard,
  AdminInput,
  AdminLabel,
  AdminSelect,
  AdminToast,
} from "@/components/admin/ui";
import type { Concert, ConcertKind, ConcertStatus } from "@/lib/cms/types";

type PresetFilter = "all" | "upcoming" | "archive" | "draft";

export default function AdminConcertsPage() {
  const { data, loading, reload } = useCmsStore();
  if (loading || !data) {
    return <p className="text-sm text-tekst-pomocniczy">Ładowanie…</p>;
  }
  return <AdminConcertsEditor key={data.settings.updated_at} data={data} reload={reload} />;
}

function AdminConcertsEditor({
  data,
  reload,
}: {
  data: CmsStoreResponse;
  reload: () => Promise<void>;
}) {
  const [concerts, setConcerts] = useState(() =>
    [...data.concerts].sort((a, b) => a.sort_order - b.sort_order),
  );
  const [stagesPl, setStagesPl] = useState(() => data.settings.stages_strip_pl);
  const [stagesEn, setStagesEn] = useState(() => data.settings.stages_strip_en);
  const [preset, setPreset] = useState<PresetFilter>("all");
  const [filterKind, setFilterKind] = useState<ConcertKind | "all">("all");
  const [filterStatus, setFilterStatus] = useState<ConcertStatus | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return concerts.filter((c) => {
      if (preset === "upcoming" && c.kind !== "upcoming") return false;
      if (preset === "archive" && c.kind !== "archive") return false;
      if (preset === "draft" && c.status !== "draft") return false;
      if (filterKind !== "all" && c.kind !== filterKind) return false;
      if (filterStatus !== "all" && c.status !== filterStatus) return false;
      return true;
    });
  }, [concerts, preset, filterKind, filterStatus]);

  const selected = concerts.find((c) => c.id === selectedId) ?? null;

  const save = useCallback(async () => {
    setBusy(true);
    setToast(null);
    try {
      await putConcerts(concerts);
      await patchSettings({ stages_strip_pl: stagesPl, stages_strip_en: stagesEn });
      setToast("Koncerty i pasek scen zapisane.");
      await reload();
      emitCmsRefresh();
    } catch {
      setToast("Błąd zapisu.");
    } finally {
      setBusy(false);
    }
  }, [concerts, stagesPl, stagesEn, reload]);

  useRegisterAdminSave({ onPublish: save, busy });

  function addConcert() {
    const id = cmsNewId("con");
    const item: Concert = {
      id,
      event_date: new Date().toISOString().slice(0, 10),
      event_time: "20:00",
      city: "",
      venue: "",
      project_name: "",
      details_pl: "",
      details_en: "",
      ticket_url: "",
      event_url: "",
      kind: filterKind === "archive" ? "archive" : "upcoming",
      status: "draft",
      sort_order: concerts.length,
    };
    setConcerts((c) => [...c, item]);
    setSelectedId(id);
  }

  async function remove(id: string) {
    if (!confirm("Usunąć koncert?")) return;
    try {
      await deleteConcertById(id);
      setConcerts((c) => c.filter((x) => x.id !== id));
      if (selectedId === id) setSelectedId(null);
      emitCmsRefresh();
      await reload();
      setToast("Koncert usunięty.");
    } catch (err) {
      setToast(err instanceof Error ? err.message : "Błąd usuwania koncertu.");
    }
  }

  return (
    <div className="space-y-4">
      {toast ? (
        <AdminToast
          message={toast}
          tone={/błąd|nie powiódł|failed|error/i.test(toast) ? "err" : "ok"}
        />
      ) : null}

      <AdminCard title="Pasek scen / stages strip">
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <AdminLabel>PL — lista oddzielona |</AdminLabel>
            <AdminInput value={stagesPl} onChange={(e) => setStagesPl(e.target.value)} />
          </div>
          <div>
            <AdminLabel>EN</AdminLabel>
            <AdminInput value={stagesEn} onChange={(e) => setStagesEn(e.target.value)} />
          </div>
        </div>
      </AdminCard>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ["all", "Wszystkie"],
            ["upcoming", "Nadchodzące"],
            ["archive", "Archiwum"],
            ["draft", "Szkice"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setPreset(key)}
            className={`rounded px-3 py-1.5 font-mono text-[11px] uppercase ${
              preset === key ? "bg-czerwony text-white" : "border border-[var(--obramowanie)] bg-bialy"
            }`}
          >
            {label}
          </button>
        ))}
        <AdminSelect
          value={filterKind}
          onChange={(e) => setFilterKind(e.target.value as ConcertKind | "all")}
          className="w-auto min-w-[140px]"
        >
          <option value="all">Wszystkie typy</option>
          <option value="upcoming">Nadchodzące</option>
          <option value="archive">Archiwum</option>
        </AdminSelect>
        <AdminSelect
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as ConcertStatus | "all")}
          className="w-auto min-w-[140px]"
        >
          <option value="all">Wszystkie statusy</option>
          <option value="published">Opublikowane</option>
          <option value="draft">Szkice</option>
        </AdminSelect>
        <AdminButton onClick={addConcert}>
          <Plus className="h-4 w-4" /> Dodaj koncert
        </AdminButton>
      </div>

      <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
        <AdminCard className="!p-3">
          <ul className="space-y-1 max-h-[55vh] overflow-y-auto text-sm">
            {filtered.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(c.id)}
                  className={`w-full rounded-lg px-2 py-2 text-left ${
                    selectedId === c.id ? "bg-powierzchnia-ciepla text-czerwony" : "hover:bg-powierzchnia-ciepla/70"
                  }`}
                >
                  <span className="font-mono text-[0.65rem] block">{c.event_date}</span>
                  {c.city || "—"} · {c.kind}
                  {c.status === "draft" ? (
                    <span className="ml-1 text-ostrzezenie text-xs">szkic</span>
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
        </AdminCard>

        {selected ? (
          <AdminCard title="Edycja koncertu">
            <ConcertEditor
              selected={selected}
              onChange={(patch) =>
                setConcerts((list) =>
                  list.map((c) => (c.id === selected.id ? { ...c, ...patch } : c)),
                )
              }
              onDelete={() => void remove(selected.id)}
            />
          </AdminCard>
        ) : (
          <AdminCard title="Wybierz koncert">Kliknij koncert z listy.</AdminCard>
        )}
      </div>
    </div>
  );
}

function ConcertEditor({
  selected,
  onChange,
  onDelete,
}: {
  selected: Concert;
  onChange: (patch: Partial<Concert>) => void;
  onDelete: () => void;
}) {
  return (
    <div className="space-y-3">
      <AdminButton variant="danger" onClick={onDelete}>
        <Trash2 className="h-4 w-4" /> Usuń
      </AdminButton>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <AdminLabel>Data (YYYY-MM-DD lub YYYY-MM)</AdminLabel>
          <AdminInput
            value={selected.event_date}
            onChange={(e) => onChange({ event_date: e.target.value })}
            placeholder="2027-01-10"
          />
        </div>
        <div>
          <AdminLabel>Godzina</AdminLabel>
          <AdminInput
            value={selected.event_time}
            onChange={(e) => onChange({ event_time: e.target.value })}
          />
        </div>
        <div>
          <AdminLabel>Miasto</AdminLabel>
          <AdminInput value={selected.city} onChange={(e) => onChange({ city: e.target.value })} />
        </div>
        <div>
          <AdminLabel>Miejsce</AdminLabel>
          <AdminInput
            value={selected.venue}
            onChange={(e) => onChange({ venue: e.target.value })}
          />
        </div>
        <div>
          <AdminLabel>Projekt</AdminLabel>
          <AdminInput
            value={selected.project_name}
            onChange={(e) => onChange({ project_name: e.target.value })}
          />
        </div>
        <div>
          <AdminLabel>Bilety URL (ticketUrl)</AdminLabel>
          <AdminInput
            value={selected.ticket_url}
            onChange={(e) => onChange({ ticket_url: e.target.value })}
            placeholder="https://…"
          />
        </div>
        <div>
          <AdminLabel>Wydarzenie URL (eventUrl)</AdminLabel>
          <AdminInput
            value={selected.event_url || ""}
            onChange={(e) => onChange({ event_url: e.target.value })}
            placeholder="https://…"
          />
        </div>
        <div>
          <AdminLabel>Typ</AdminLabel>
          <AdminSelect
            value={selected.kind}
            onChange={(e) => onChange({ kind: e.target.value as ConcertKind })}
          >
            <option value="upcoming">Nadchodzące</option>
            <option value="archive">Archiwum</option>
          </AdminSelect>
        </div>
        <div>
          <AdminLabel>Status</AdminLabel>
          <AdminSelect
            value={selected.status}
            onChange={(e) => onChange({ status: e.target.value as ConcertStatus })}
          >
            <option value="published">Opublikowany</option>
            <option value="draft">Szkic</option>
          </AdminSelect>
        </div>
      </div>
      <LocalizedTextarea
        label="Szczegóły"
        valuePl={selected.details_pl}
        valueEn={selected.details_en}
        onChangePl={(v) => onChange({ details_pl: v })}
        onChangeEn={(v) => onChange({ details_en: v })}
      />
    </div>
  );
}