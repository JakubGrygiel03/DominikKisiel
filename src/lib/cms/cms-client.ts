import type { Album, CmsStore, Concert, Inquiry, Project, SiteSettings } from "./types";

export function cmsNewId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export type CmsStoreMeta = {
  unreadInquiries: number;
  authMode: "demo" | "supabase";
  mode: "demo" | "supabase";
  supabase: boolean;
  resend: boolean;
};

export type CmsStoreResponse = CmsStore & {
  meta: CmsStoreMeta;
};

function normalizeStoreResponse(raw: Record<string, unknown>): CmsStoreResponse {
  const nested = raw.store as CmsStore | undefined;
  const base: CmsStore = nested ?? {
    settings: raw.settings as SiteSettings,
    projects: (raw.projects as Project[]) ?? [],
    concerts: (raw.concerts as Concert[]) ?? [],
    albums: (raw.albums as Album[]) ?? [],
    inquiries: (raw.inquiries as Inquiry[]) ?? [],
    newsletter: (raw.newsletter as CmsStore["newsletter"]) ?? [],
  };

  const metaRaw = (raw.meta as Partial<CmsStoreMeta> | undefined) ?? {};
  const unread =
    typeof raw.unread === "number" ? raw.unread : (metaRaw.unreadInquiries ?? 0);
  const authMode = (metaRaw.authMode ?? raw.mode ?? "demo") as CmsStoreMeta["authMode"];

  return {
    ...base,
    meta: {
      unreadInquiries: unread,
      authMode,
      mode: authMode,
      supabase: Boolean(metaRaw.supabase ?? raw.supabase),
      resend: Boolean(metaRaw.resend ?? raw.resend),
    },
  };
}

export async function fetchCmsStore(): Promise<CmsStoreResponse> {
  const res = await fetch("/api/cms/store", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load store");
  const raw = (await res.json()) as Record<string, unknown>;
  return normalizeStoreResponse(raw);
}

export async function patchSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
  const res = await fetch("/api/cms/settings", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  if (!res.ok) throw new Error("Save failed");
  const data = await res.json();
  return data.settings;
}

export async function putProjects(projects: Project[]): Promise<Project[]> {
  const res = await fetch("/api/cms/projects", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ projects }),
  });
  if (!res.ok) throw new Error("Save failed");
  const data = await res.json();
  return data.projects;
}

export async function deleteProjectById(id: string) {
  const res = await fetch(`/api/cms/projects/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Delete failed");
}

export async function putConcerts(concerts: Concert[]): Promise<Concert[]> {
  const res = await fetch("/api/cms/concerts", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ concerts }),
  });
  if (!res.ok) throw new Error("Save failed");
  const data = await res.json();
  return data.concerts;
}

export async function deleteConcertById(id: string) {
  const res = await fetch(`/api/cms/concerts/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Delete failed");
}

export async function putAlbums(albums: Album[]): Promise<Album[]> {
  const res = await fetch("/api/cms/albums", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ albums }),
  });
  if (!res.ok) throw new Error("Save failed");
  const data = await res.json();
  return data.albums;
}

export async function deleteAlbumById(id: string) {
  const res = await fetch(`/api/cms/albums/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Delete failed");
}

export async function patchInquiry(
  id: string,
  patch: Partial<Pick<Inquiry, "status" | "private_note">>,
) {
  const res = await fetch(`/api/cms/inquiries/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  if (!res.ok) throw new Error("Update failed");
  const data = await res.json();
  return data.inquiry as Inquiry;
}

export async function deleteInquiryById(id: string) {
  const res = await fetch(`/api/cms/inquiries/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Delete failed");
}

export async function deleteNewsletterById(id: string) {
  const res = await fetch(`/api/cms/newsletter/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Delete failed");
}

export async function uploadFile(file: File): Promise<string> {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch("/api/cms/upload", { method: "POST", body: form });
  if (!res.ok) {
    let message = "Upload nie powiódł się";
    try {
      const data = (await res.json()) as { error?: string };
      if (typeof data.error === "string" && data.error.trim()) {
        message = data.error;
      }
    } catch {
      /* ignore */
    }
    throw new Error(message);
  }
  const data = await res.json();
  return data.url as string;
}