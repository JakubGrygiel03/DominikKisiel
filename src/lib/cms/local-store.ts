import { promises as fs } from "fs";
import path from "path";
import { defaultContent } from "@/data/default-content";
import { normalizeSectionOrder } from "@/lib/site/sections";
import type { Album, CmsStore, Project, SiteSettings } from "./types";

const LEGACY_BOOKING_PROJECT_IDS = new Set(["p-duo", "p-collab"]);

function normalizeAlbum(album: Album): Album {
  const label = album.label ?? "";
  const isVibrant =
    typeof album.is_vibrant_records === "boolean"
      ? album.is_vibrant_records
      : /vibrant\s*records/i.test(label);
  return {
    ...album,
    label,
    is_vibrant_records: isVibrant,
  };
}

function normalizeProject(project: Project): Project {
  return {
    ...project,
    lineup: (project.lineup || "")
      .replace(/flet barokowy/gi, "flety")
      .replace(/baroque flute/gi, "flutes"),
    is_visible: LEGACY_BOOKING_PROJECT_IDS.has(project.id)
      ? false
      : project.is_visible,
  };
}

function normalizeSettings(settings: SiteSettings): SiteSettings {
  return {
    ...settings,
    section_order: normalizeSectionOrder(settings.section_order),
    youtube_video_url:
      settings.youtube_video_url ||
      settings.youtube_url ||
      defaultContent.settings.youtube_video_url,
  };
}

function mergeDefaultProjects(projects: Project[]): Project[] {
  const hasLegacyBookingCards = (projects || []).some(
    (p) => LEGACY_BOOKING_PROJECT_IDS.has(p.id) && p.is_visible,
  );
  const hasStaleFluteCopy = (projects || []).some(
    (p) => /flet barokowy|baroque flute/i.test(p.lineup || ""),
  );

  // One-shot refresh of the 2027 booking lineup after the Dec 2026 artist review.
  if (hasLegacyBookingCards || hasStaleFluteCopy || !(projects || []).some((p) => p.id === "p-trio")) {
    const custom = (projects || []).filter(
      (p) =>
        !defaultContent.projects.some((seed) => seed.id === p.id) &&
        !LEGACY_BOOKING_PROJECT_IDS.has(p.id),
    );
    return [...defaultContent.projects, ...custom.map(normalizeProject)].sort(
      (a, b) => a.sort_order - b.sort_order,
    );
  }

  const byId = new Map(projects.map((p) => [p.id, normalizeProject(p)]));
  for (const seed of defaultContent.projects) {
    if (!byId.has(seed.id)) {
      byId.set(seed.id, seed);
    }
  }
  return [...byId.values()].sort((a, b) => a.sort_order - b.sort_order);
}

function normalizeStore(store: CmsStore): CmsStore {
  return {
    ...store,
    settings: normalizeSettings(store.settings),
    projects: mergeDefaultProjects(store.projects || []),
    albums: (store.albums || []).map(normalizeAlbum),
  };
}

const STORE_DIR = path.join(process.cwd(), ".local-cms-data");
const STORE_FILE = path.join(STORE_DIR, "cms-store.json");

let memoryStore: CmsStore | null = null;
let writeDisabled = false;

function cloneStore(store: CmsStore): CmsStore {
  return structuredClone(store);
}

async function ensureDir(): Promise<boolean> {
  try {
    await fs.mkdir(STORE_DIR, { recursive: true });
    return true;
  } catch {
    writeDisabled = true;
    return false;
  }
}

export async function readLocalStore(): Promise<CmsStore> {
  if (memoryStore) return cloneStore(memoryStore);

  try {
    const raw = await fs.readFile(STORE_FILE, "utf8");
    const parsed = normalizeStore(JSON.parse(raw) as CmsStore);
    memoryStore = parsed;
    return cloneStore(parsed);
  } catch {
    memoryStore = normalizeStore(cloneStore(defaultContent));
    if (!writeDisabled) {
      const ok = await ensureDir();
      if (ok) {
        try {
          await fs.writeFile(STORE_FILE, JSON.stringify(memoryStore, null, 2), "utf8");
        } catch {
          writeDisabled = true;
        }
      }
    }
    return cloneStore(memoryStore);
  }
}

export async function writeLocalStore(store: CmsStore): Promise<void> {
  memoryStore = normalizeStore(cloneStore(store));
  memoryStore.settings.updated_at = new Date().toISOString();

  if (writeDisabled) return;

  const ok = await ensureDir();
  if (!ok) return;

  try {
    await fs.writeFile(STORE_FILE, JSON.stringify(memoryStore, null, 2), "utf8");
  } catch {
    writeDisabled = true;
  }
}

export function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
