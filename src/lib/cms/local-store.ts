import { promises as fs } from "fs";
import path from "path";
import { defaultContent } from "@/data/default-content";
import { normalizeSectionOrder } from "@/lib/site/sections";
import type { Album, CmsStore, Concert, Project, SiteSettings } from "./types";

const LEGACY_BOOKING_PROJECT_IDS = new Set(["p-duo", "p-collab"]);
const SEED_UPCOMING_IDS = new Set(["c-oliva-2027", "c-piano-perspectives-2027"]);

type LocalCmsFile = CmsStore & {
  /** Set after one-time seed merge so Demo deletes of projects/concerts persist. */
  _seedMergedAt?: string;
};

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

function normalizeConcert(concert: Concert): Concert {
  return {
    ...concert,
    ticket_url: concert.ticket_url || "",
    event_url: concert.event_url || "",
  };
}

function normalizeSettings(settings: SiteSettings): SiteSettings {
  const defaults = defaultContent.settings;
  const booking =
    settings.booking_email && !/kontakt@dominikkisiel\.pl/i.test(settings.booking_email)
      ? settings.booking_email
      : defaults.booking_email;

  const riderItems = settings.rider_items || [];
  const hasStaleRider =
    riderItems.length === 0 ||
    riderItems.some((item) =>
      /Steinway \/ Yamaha C7 lub równoważny|preferred Steinway \/ Yamaha C7 or equivalent/i.test(
        `${item.text_pl} ${item.text_en}`,
      ),
    );

  return {
    ...settings,
    section_order: normalizeSectionOrder(settings.section_order),
    youtube_video_url:
      settings.youtube_video_url || settings.youtube_url || defaults.youtube_video_url,
    booking_email: booking,
    management_line_pl: settings.management_line_pl || defaults.management_line_pl,
    management_line_en: settings.management_line_en || defaults.management_line_en,
    contract_note_pl: settings.contract_note_pl || defaults.contract_note_pl,
    contract_note_en: settings.contract_note_en || defaults.contract_note_en,
    rider_items: hasStaleRider ? defaults.rider_items : riderItems,
  };
}

function mergeDefaultProjects(projects: Project[]): Project[] {
  const hasLegacyBookingCards = (projects || []).some(
    (p) => LEGACY_BOOKING_PROJECT_IDS.has(p.id) && p.is_visible,
  );
  const hasStaleFluteCopy = (projects || []).some(
    (p) => /flet barokowy|baroque flute/i.test(p.lineup || ""),
  );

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

function mergeDefaultConcerts(concerts: Concert[]): Concert[] {
  const list = (concerts || []).map(normalizeConcert);
  const byId = new Map(list.map((c) => [c.id, c]));
  const hasSeedUpcoming = [...SEED_UPCOMING_IDS].every((id) => byId.has(id));

  if (!hasSeedUpcoming) {
    for (const seed of defaultContent.concerts) {
      if (SEED_UPCOMING_IDS.has(seed.id) || !byId.has(seed.id)) {
        byId.set(seed.id, seed);
      }
    }
  } else {
    for (const seed of defaultContent.concerts) {
      if (!byId.has(seed.id)) byId.set(seed.id, seed);
    }
  }

  return [...byId.values()]
    .map(normalizeConcert)
    .sort((a, b) => a.sort_order - b.sort_order);
}

/** Field-level normalize only — never re-inject deleted seed rows. */
function normalizeStoreFields(store: CmsStore): CmsStore {
  return {
    ...store,
    settings: normalizeSettings(store.settings),
    projects: (store.projects || []).map(normalizeProject),
    concerts: (store.concerts || []).map(normalizeConcert),
    albums: (store.albums || []).map(normalizeAlbum),
  };
}

/** One-time migration of older local JSON files. */
function migrateSeedContent(store: CmsStore): CmsStore {
  return {
    ...store,
    settings: normalizeSettings(store.settings),
    projects: mergeDefaultProjects(store.projects || []),
    concerts: mergeDefaultConcerts(store.concerts || []),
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

async function persistMemory(): Promise<void> {
  if (!memoryStore || writeDisabled) return;
  const ok = await ensureDir();
  if (!ok) return;
  try {
    await fs.writeFile(STORE_FILE, JSON.stringify(memoryStore, null, 2), "utf8");
  } catch {
    writeDisabled = true;
  }
}

function stripLocalMeta(store: LocalCmsFile): CmsStore {
  const { _seedMergedAt: _flag, ...rest } = store;
  void _flag;
  return rest;
}

export async function readLocalStore(): Promise<CmsStore> {
  if (memoryStore) return stripLocalMeta(cloneStore(memoryStore) as LocalCmsFile);

  try {
    const raw = await fs.readFile(STORE_FILE, "utf8");
    const parsed = JSON.parse(raw) as LocalCmsFile;
    const needsSeedMerge = !parsed._seedMergedAt;
    const normalized = needsSeedMerge
      ? migrateSeedContent(parsed)
      : normalizeStoreFields(parsed);

    memoryStore = {
      ...normalized,
      _seedMergedAt: parsed._seedMergedAt || new Date().toISOString(),
    } as LocalCmsFile;

    if (needsSeedMerge) {
      await persistMemory();
    }

    return stripLocalMeta(cloneStore(memoryStore) as LocalCmsFile);
  } catch {
    memoryStore = {
      ...migrateSeedContent(cloneStore(defaultContent)),
      _seedMergedAt: new Date().toISOString(),
    } as LocalCmsFile;
    if (!writeDisabled) {
      await persistMemory();
    }
    return stripLocalMeta(cloneStore(memoryStore) as LocalCmsFile);
  }
}

export async function writeLocalStore(store: CmsStore): Promise<void> {
  const previousFlag = (memoryStore as LocalCmsFile | null)?._seedMergedAt;
  const next = normalizeStoreFields(cloneStore(store)) as LocalCmsFile;
  next.settings.updated_at = new Date().toISOString();
  // Preserve migration flag so seed merge does not run again on next process start.
  next._seedMergedAt = previousFlag || new Date().toISOString();
  memoryStore = next;

  if (writeDisabled) return;
  await persistMemory();
}

export function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
