"use client";

import { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import { Plus, Star, Trash2 } from "lucide-react";
import {
  cmsNewId,
  deleteAlbumById,
  putAlbums,
  uploadFile,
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
import type { Album, AlbumCategory } from "@/lib/cms/types";

function sortAlbums(list: Album[]) {
  return [...list].sort((a, b) => a.sort_order - b.sort_order);
}

export default function AdminDiscographyPage() {
  const { data, loading, reload } = useCmsStore();
  if (loading || !data) {
    return <p className="text-sm text-tekst-pomocniczy">Ładowanie…</p>;
  }
  return (
    <AdminDiscographyEditor key={data.settings.updated_at} data={data} reload={reload} />
  );
}

function AdminDiscographyEditor({
  data,
  reload,
}: {
  data: CmsStoreResponse;
  reload: () => Promise<void>;
}) {
  const [albums, setAlbums] = useState(() => sortAlbums(data.albums));
  const [category, setCategory] = useState<AlbumCategory | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (category === "all") return albums;
    return albums.filter((a) => a.category === category);
  }, [albums, category]);

  const selected = albums.find((a) => a.id === selectedId) ?? null;

  const save = useCallback(async () => {
    setBusy(true);
    setToast(null);
    try {
      await putAlbums(albums);
      setToast("Dyskografia zapisana.");
      await reload();
      emitCmsRefresh();
    } catch {
      setToast("Błąd zapisu.");
    } finally {
      setBusy(false);
    }
  }, [albums, reload]);

  useRegisterAdminSave({ onPublish: save, busy });

  function addAlbum() {
    const id = cmsNewId("alb");
    setAlbums((a) => [
      ...a,
      {
        id,
        title: "Nowy album",
        year: new Date().getFullYear().toString(),
        label: "",
        category: category === "wspolprace" ? "wspolprace" : "autorskie",
        ensemble: "",
        description_pl: "",
        description_en: "",
        cover_url: "",
        bandcamp_url: "",
        bandcamp_album_id: "",
        spotify_url: "",
        is_featured_hero: false,
        is_vibrant_records: false,
        sort_order: a.length,
      },
    ]);
    setSelectedId(id);
  }

  function patchSelected(p: Partial<Album>) {
    if (!selectedId) return;
    setAlbums((list) => list.map((a) => (a.id === selectedId ? { ...a, ...p } : a)));
  }

  function setFeaturedHero(id: string) {
    setAlbums((list) => list.map((a) => ({ ...a, is_featured_hero: a.id === id })));
  }

  async function remove(id: string) {
    if (!confirm("Usunąć album?")) return;
    try {
      await deleteAlbumById(id);
      setAlbums((a) => a.filter((x) => x.id !== id));
      if (selectedId === id) setSelectedId(null);
      emitCmsRefresh();
      await reload();
      setToast("Album usunięty.");
    } catch (err) {
      setToast(err instanceof Error ? err.message : "Błąd usuwania albumu.");
    }
  }

  async function onCoverUpload(file: File) {
    try {
      const url = await uploadFile(file);
      patchSelected({ cover_url: url });
      setToast("Okładka wgrana.");
    } catch (err) {
      setToast(err instanceof Error ? err.message : "Błąd uploadu okładki.");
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

      <div className="flex flex-wrap gap-2">
        <AdminSelect
          value={category}
          onChange={(e) => setCategory(e.target.value as AlbumCategory | "all")}
          className="w-auto"
        >
          <option value="all">Wszystkie</option>
          <option value="autorskie">Autorskie</option>
          <option value="wspolprace">Duety i współprace</option>
        </AdminSelect>
        <AdminButton onClick={addAlbum}>
          <Plus className="h-4 w-4" /> Dodaj album
        </AdminButton>
      </div>

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <AdminCard className="!p-3">
          <ul className="space-y-1 max-h-[55vh] overflow-y-auto text-sm">
            {filtered.map((a) => (
              <li key={a.id}>
                <button
                  type="button"
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left ${
                    selectedId === a.id ? "bg-powierzchnia-ciepla" : "hover:bg-powierzchnia-ciepla/70"
                  }`}
                  onClick={() => setSelectedId(a.id)}
                >
                  {a.is_featured_hero ? <Star className="h-3 w-3 shrink-0 text-czerwony" /> : null}
                  <span className="truncate">{a.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </AdminCard>

        {selected ? (
          <AdminCard title={selected.title}>
            <AlbumEditor
              album={selected}
              onPatch={patchSelected}
              onRemove={() => void remove(selected.id)}
              onSetFeatured={() => setFeaturedHero(selected.id)}
              onCoverUpload={(f) => void onCoverUpload(f)}
            />
          </AdminCard>
        ) : (
          <AdminCard title="Wybierz album">Kliknij album z listy.</AdminCard>
        )}
      </div>
    </div>
  );
}

function AlbumEditor({
  album,
  onPatch,
  onRemove,
  onSetFeatured,
  onCoverUpload,
}: {
  album: Album;
  onPatch: (p: Partial<Album>) => void;
  onRemove: () => void;
  onSetFeatured: () => void;
  onCoverUpload: (file: File) => void;
}) {
  return (
    <div className="space-y-3">
      <AdminButton variant="danger" onClick={onRemove}>
        <Trash2 className="h-4 w-4" /> Usuń
      </AdminButton>

      <div className="grid gap-3 sm:grid-cols-2">
        <TextField label="Tytuł" value={album.title} onChange={(v) => onPatch({ title: v })} />
        <TextField label="Rok" value={album.year} onChange={(v) => onPatch({ year: v })} />
        <TextField
          label="Wydawnictwo (label)"
          value={album.label}
          onChange={(v) => {
            const next = { label: v } as Partial<Album>;
            if (/vibrant\s*records/i.test(v)) next.is_vibrant_records = true;
            onPatch(next);
          }}
        />
        <div>
          <AdminLabel>Kategoria</AdminLabel>
          <AdminSelect
            value={album.category}
            onChange={(e) => onPatch({ category: e.target.value as AlbumCategory })}
          >
            <option value="autorskie">Autorskie / Solo</option>
            <option value="wspolprace">Zespoły / współprace</option>
          </AdminSelect>
        </div>
        <div className="sm:col-span-2">
          <TextField
            label="Skład / ensemble"
            value={album.ensemble}
            onChange={(v) => onPatch({ ensemble: v })}
          />
        </div>
      </div>

      <LocalizedTextarea
        label="Opis"
        valuePl={album.description_pl}
        valueEn={album.description_en}
        onChangePl={(v) => onPatch({ description_pl: v })}
        onChangeEn={(v) => onPatch({ description_en: v })}
      />

      <div>
        <AdminLabel>Okładka</AdminLabel>
        <div className="relative mt-1 aspect-square w-32 overflow-hidden rounded border border-[var(--obramowanie)] bg-powierzchnia-ciepla">
          {album.cover_url ? (
            <Image
              src={album.cover_url}
              alt=""
              fill
              className="object-cover"
              unoptimized={album.cover_url.startsWith("data:")}
            />
          ) : null}
        </div>
        <input
          type="file"
          accept="image/*"
          className="mt-2 text-sm"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onCoverUpload(f);
            e.target.value = "";
          }}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <TextField
          label="Bandcamp URL"
          value={album.bandcamp_url}
          onChange={(v) => onPatch({ bandcamp_url: v })}
        />
        <TextField
          label="Bandcamp album ID (embed)"
          value={album.bandcamp_album_id}
          onChange={(v) => onPatch({ bandcamp_album_id: v })}
        />
        <TextField
          label="Spotify"
          value={album.spotify_url}
          onChange={(v) => onPatch({ spotify_url: v })}
        />
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={album.is_featured_hero}
          onChange={onSetFeatured}
          className="accent-[var(--czerwony)]"
        />
        Wyróżniony w Hero (tylko jeden)
      </label>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={Boolean(album.is_vibrant_records)}
          onChange={(e) => onPatch({ is_vibrant_records: e.target.checked })}
          className="accent-[var(--czerwony)]"
        />
        Vibrant Records — autorska wytwórnia Dominika Kisiela
      </label>
    </div>
  );
}

function TextField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <AdminLabel>{label}</AdminLabel>
      <AdminInput value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}