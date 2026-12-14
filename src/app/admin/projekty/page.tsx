"use client";

import { useCallback, useState } from "react";
import { Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import { cmsNewId, deleteProjectById, putProjects, type CmsStoreResponse } from "@/lib/cms/cms-client";
import { emitCmsRefresh } from "@/components/admin/AdminShell";
import { LocalizedInput, LocalizedTextarea } from "@/components/admin/fields";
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
import type { Project } from "@/lib/cms/types";

function sortProjects(list: Project[]) {
  return [...list].sort((a, b) => a.sort_order - b.sort_order);
}

export default function AdminProjectsPage() {
  const { data, loading, reload } = useCmsStore();
  if (loading || !data) {
    return <p className="text-sm text-tekst-pomocniczy">Ładowanie…</p>;
  }
  return <AdminProjectsEditor key={data.settings.updated_at} data={data} reload={reload} />;
}

function AdminProjectsEditor({
  data,
  reload,
}: {
  data: CmsStoreResponse;
  reload: () => Promise<void>;
}) {
  const sortedInitial = sortProjects(data.projects);
  const [projects, setProjects] = useState(() => sortedInitial);
  const [selectedId, setSelectedId] = useState<string | null>(() => sortedInitial[0]?.id ?? null);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const { lang } = useAdminLanguage();

  const selected = projects.find((p) => p.id === selectedId) ?? null;

  const save = useCallback(async () => {
    setBusy(true);
    setToast(null);
    try {
      await putProjects(projects);
      setToast("Projekty zapisane.");
      await reload();
      emitCmsRefresh();
    } catch {
      setToast("Błąd zapisu.");
    } finally {
      setBusy(false);
    }
  }, [projects, reload]);

  useRegisterAdminSave({ onPublish: save, busy });

  function addProject() {
    const id = cmsNewId("proj");
    const next: Project = {
      id,
      tag: "NOWY",
      title_pl: "Nowy projekt",
      title_en: "New project",
      subtitle: "",
      lineup: "",
      description_pl: "",
      description_en: "",
      sort_order: projects.length,
      is_visible: true,
    };
    setProjects((p) => [...p, next]);
    setSelectedId(id);
  }

  async function removeProject(id: string) {
    if (!confirm("Usunąć projekt?")) return;
    setBusy(true);
    try {
      await deleteProjectById(id);
      setProjects((p) => p.filter((x) => x.id !== id));
      emitCmsRefresh();
      await reload();
    } finally {
      setBusy(false);
    }
  }

  function move(id: string, dir: -1 | 1) {
    const idx = projects.findIndex((p) => p.id === id);
    const j = idx + dir;
    if (idx < 0 || j < 0 || j >= projects.length) return;
    const copy = [...projects];
    [copy[idx], copy[j]] = [copy[j], copy[idx]];
    setProjects(copy.map((p, i) => ({ ...p, sort_order: i })));
  }

  return (
    <div className="space-y-4">
      {toast ? <AdminToast message={toast} tone={toast.includes("Błąd") ? "err" : "ok"} /> : null}
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <AdminButton onClick={addProject}>
              <Plus className="h-4 w-4" /> Dodaj
            </AdminButton>
            {selected ? (
              <AdminButton variant="danger" onClick={() => void removeProject(selected.id)}>
                <Trash2 className="h-4 w-4" /> Usuń
              </AdminButton>
            ) : null}
          </div>
          <ProjectList
            projects={projects}
            lang={lang}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onMove={move}
            onToggle={(id) =>
              setProjects((ps) =>
                ps.map((p) => (p.id === id ? { ...p, is_visible: !p.is_visible } : p)),
              )
            }
          />
        </div>

        {selected ? (
          <AdminCard title="Edycja projektu">
            <div className="space-y-4">
              <div>
                <AdminLabel>Tag</AdminLabel>
                <AdminInput
                  value={selected.tag}
                  onChange={(e) =>
                    setProjects((ps) =>
                      ps.map((p) => (p.id === selected.id ? { ...p, tag: e.target.value } : p)),
                    )
                  }
                />
              </div>
              <LocalizedInput
                label="Tytuł"
                valuePl={selected.title_pl}
                valueEn={selected.title_en}
                onChangePl={(v) =>
                  setProjects((ps) =>
                    ps.map((p) => (p.id === selected.id ? { ...p, title_pl: v } : p)),
                  )
                }
                onChangeEn={(v) =>
                  setProjects((ps) =>
                    ps.map((p) => (p.id === selected.id ? { ...p, title_en: v } : p)),
                  )
                }
              />
              <div>
                <AdminLabel>Subtitle</AdminLabel>
                <AdminInput
                  value={selected.subtitle}
                  onChange={(e) =>
                    setProjects((ps) =>
                      ps.map((p) =>
                        p.id === selected.id ? { ...p, subtitle: e.target.value } : p,
                      ),
                    )
                  }
                />
              </div>
              <div>
                <AdminLabel>Line-up</AdminLabel>
                <AdminInput
                  value={selected.lineup}
                  onChange={(e) =>
                    setProjects((ps) =>
                      ps.map((p) => (p.id === selected.id ? { ...p, lineup: e.target.value } : p)),
                    )
                  }
                />
              </div>
              <LocalizedTextarea
                label="Opis"
                valuePl={selected.description_pl}
                valueEn={selected.description_en}
                onChangePl={(v) =>
                  setProjects((ps) =>
                    ps.map((p) => (p.id === selected.id ? { ...p, description_pl: v } : p)),
                  )
                }
                onChangeEn={(v) =>
                  setProjects((ps) =>
                    ps.map((p) => (p.id === selected.id ? { ...p, description_en: v } : p)),
                  )
                }
              />
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={selected.is_visible}
                  onChange={(e) =>
                    setProjects((ps) =>
                      ps.map((p) =>
                        p.id === selected.id ? { ...p, is_visible: e.target.checked } : p,
                      ),
                    )
                  }
                  className="accent-[var(--czerwony)]"
                />
                Widoczny na stronie
              </label>
            </div>
          </AdminCard>
        ) : (
          <AdminCard title="Wybierz projekt">Kliknij projekt na liście.</AdminCard>
        )}
      </div>
    </div>
  );
}

function ProjectList({
  projects,
  lang,
  selectedId,
  onSelect,
  onMove,
  onToggle,
}: {
  projects: Project[];
  lang: "pl" | "en";
  selectedId: string | null;
  onSelect: (id: string) => void;
  onMove: (id: string, dir: -1 | 1) => void;
  onToggle: (id: string) => void;
}) {
  return (
    <AdminCard className="!p-3">
      <ul className="space-y-1 max-h-[60vh] overflow-y-auto">
        {projects.map((p) => (
          <li key={p.id}>
            <div
              className={`flex items-center gap-2 rounded-lg border px-2 py-2 text-sm ${
                selectedId === p.id
                  ? "border-czerwony/40 bg-powierzchnia-ciepla"
                  : "border-transparent hover:bg-powierzchnia-ciepla/60"
              }`}
            >
              <button type="button" className="flex-1 text-left" onClick={() => onSelect(p.id)}>
                {lang === "pl" ? p.title_pl : p.title_en}
              </button>
              <button
                type="button"
                className="p-1 text-tekst-pomocniczy hover:text-czerwony"
                onClick={() => onToggle(p.id)}
                aria-label="Widoczność"
              >
                {p.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </button>
              <button type="button" className="text-xs font-mono" onClick={() => onMove(p.id, -1)}>
                ↑
              </button>
              <button type="button" className="text-xs font-mono" onClick={() => onMove(p.id, 1)}>
                ↓
              </button>
            </div>
          </li>
        ))}
      </ul>
    </AdminCard>
  );
}