import { promises as fs } from "fs";
import path from "path";
import { defaultContent } from "@/data/default-content";
import { normalizeSectionOrder } from "@/lib/site/sections";
import type { CmsStore } from "./types";

function normalizeStore(store: CmsStore): CmsStore {
  return {
    ...store,
    settings: {
      ...store.settings,
      section_order: normalizeSectionOrder(store.settings.section_order),
    },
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
  memoryStore = cloneStore(store);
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
