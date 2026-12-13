import { revalidatePath } from "next/cache";
import { isSupabaseConfigured } from "./env";
import { newId, readLocalStore, writeLocalStore } from "./local-store";
import type {
  Album,
  CmsStore,
  Concert,
  Inquiry,
  InquiryIntent,
  InquiryStatus,
  NewsletterSubscriber,
  Project,
  SiteSettings,
} from "./types";

function revalidatePublic() {
  try {
    revalidatePath("/");
    revalidatePath("/rider");
  } catch {
    /* ignore outside request context */
  }
}

/* ───────── Local / Demo implementations ───────── */

async function localGetStore(): Promise<CmsStore> {
  return readLocalStore();
}

async function localUpdateSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
  const store = await readLocalStore();
  store.settings = { ...store.settings, ...patch, updated_at: new Date().toISOString() };
  await writeLocalStore(store);
  revalidatePublic();
  return store.settings;
}

async function localSaveProjects(projects: Project[]): Promise<Project[]> {
  const store = await readLocalStore();
  store.projects = projects;
  await writeLocalStore(store);
  revalidatePublic();
  return projects;
}

async function localSaveConcerts(concerts: Concert[]): Promise<Concert[]> {
  const store = await readLocalStore();
  store.concerts = concerts;
  await writeLocalStore(store);
  revalidatePublic();
  return concerts;
}

async function localSaveAlbums(albums: Album[]): Promise<Album[]> {
  const store = await readLocalStore();
  store.albums = albums;
  await writeLocalStore(store);
  revalidatePublic();
  return albums;
}

async function localCreateInquiry(input: {
  intent: InquiryIntent;
  sender_name: string;
  sender_email: string;
  project_name?: string;
  city_date?: string;
  message: string;
}): Promise<Inquiry> {
  const store = await readLocalStore();
  const inquiry: Inquiry = {
    id: newId("inq"),
    created_at: new Date().toISOString(),
    intent: input.intent,
    sender_name: input.sender_name,
    sender_email: input.sender_email,
    project_name: input.project_name || "",
    city_date: input.city_date || "",
    message: input.message,
    status: "new",
    private_note: "",
  };
  store.inquiries = [inquiry, ...store.inquiries];
  await writeLocalStore(store);
  return inquiry;
}

async function localUpdateInquiry(
  id: string,
  patch: Partial<Pick<Inquiry, "status" | "private_note">>,
): Promise<Inquiry | null> {
  const store = await readLocalStore();
  const idx = store.inquiries.findIndex((i) => i.id === id);
  if (idx < 0) return null;
  store.inquiries[idx] = { ...store.inquiries[idx], ...patch };
  await writeLocalStore(store);
  return store.inquiries[idx];
}

async function localDeleteInquiry(id: string): Promise<boolean> {
  const store = await readLocalStore();
  const before = store.inquiries.length;
  store.inquiries = store.inquiries.filter((i) => i.id !== id);
  await writeLocalStore(store);
  return store.inquiries.length < before;
}

async function localSubscribeNewsletter(input: {
  email: string;
  lang: "pl" | "en";
  source?: string;
}): Promise<NewsletterSubscriber | { exists: true }> {
  const store = await readLocalStore();
  const email = input.email.trim().toLowerCase();
  if (store.newsletter.some((n) => n.email === email)) {
    return { exists: true };
  }
  const sub: NewsletterSubscriber = {
    id: newId("nl"),
    created_at: new Date().toISOString(),
    email,
    lang: input.lang,
    source: input.source || "website",
  };
  store.newsletter = [sub, ...store.newsletter];
  await writeLocalStore(store);
  return sub;
}

async function localDeleteSubscriber(id: string): Promise<boolean> {
  const store = await readLocalStore();
  const before = store.newsletter.length;
  store.newsletter = store.newsletter.filter((n) => n.id !== id);
  await writeLocalStore(store);
  return store.newsletter.length < before;
}

/* ───────── Supabase implementations (thin wrappers) ───────── */

async function supabaseGetStore(): Promise<CmsStore> {
  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();

  const [settingsRes, projectsRes, concertsRes, albumsRes, inquiriesRes, newsletterRes] =
    await Promise.all([
      supabase.from("site_settings").select("*").eq("id", 1).single(),
      supabase.from("projects").select("*").order("sort_order"),
      supabase.from("concerts").select("*").order("sort_order"),
      supabase.from("albums").select("*").order("sort_order"),
      supabase.from("inquiries").select("*").order("created_at", { ascending: false }),
      supabase.from("newsletter_subscribers").select("*").order("created_at", { ascending: false }),
    ]);

  if (settingsRes.error || !settingsRes.data) {
    return localGetStore();
  }

  const row = settingsRes.data as Record<string, unknown>;
  return {
    settings: {
      ...(row as unknown as SiteSettings),
      rider_items: (row.rider_items as SiteSettings["rider_items"]) || [],
      awards: (row.awards as SiteSettings["awards"]) || [],
      media_mentions: (row.media_mentions as SiteSettings["media_mentions"]) || [],
      press_quotes: (row.press_quotes as SiteSettings["press_quotes"]) || [],
    },
    projects: (projectsRes.data as Project[]) || [],
    concerts: (concertsRes.data as Concert[]) || [],
    albums: (albumsRes.data as Album[]) || [],
    inquiries: (inquiriesRes.data as Inquiry[]) || [],
    newsletter: (newsletterRes.data as NewsletterSubscriber[]) || [],
  };
}

/* ───────── Public API ───────── */

export async function getCmsStore(): Promise<CmsStore> {
  if (isSupabaseConfigured()) {
    try {
      return await supabaseGetStore();
    } catch {
      return localGetStore();
    }
  }
  return localGetStore();
}

export async function updateSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
  if (isSupabaseConfigured()) {
    try {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("site_settings")
        .update({ ...patch, updated_at: new Date().toISOString() })
        .eq("id", 1)
        .select()
        .single();
      if (!error && data) {
        revalidatePublic();
        return data as unknown as SiteSettings;
      }
    } catch {
      /* fall through */
    }
  }
  return localUpdateSettings(patch);
}

export async function saveProjects(projects: Project[]): Promise<Project[]> {
  if (isSupabaseConfigured()) {
    try {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      for (const p of projects) {
        await supabase.from("projects").upsert(p);
      }
      revalidatePublic();
      return projects;
    } catch {
      /* fall through */
    }
  }
  return localSaveProjects(projects);
}

export async function saveConcerts(concerts: Concert[]): Promise<Concert[]> {
  if (isSupabaseConfigured()) {
    try {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      for (const c of concerts) {
        await supabase.from("concerts").upsert(c);
      }
      revalidatePublic();
      return concerts;
    } catch {
      /* fall through */
    }
  }
  return localSaveConcerts(concerts);
}

export async function saveAlbums(albums: Album[]): Promise<Album[]> {
  if (isSupabaseConfigured()) {
    try {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      for (const a of albums) {
        await supabase.from("albums").upsert(a);
      }
      revalidatePublic();
      return albums;
    } catch {
      /* fall through */
    }
  }
  return localSaveAlbums(albums);
}

export async function deleteProject(id: string): Promise<void> {
  const store = await getCmsStore();
  await saveProjects(store.projects.filter((p) => p.id !== id));
}

export async function deleteConcert(id: string): Promise<void> {
  const store = await getCmsStore();
  await saveConcerts(store.concerts.filter((c) => c.id !== id));
}

export async function deleteAlbum(id: string): Promise<void> {
  const store = await getCmsStore();
  await saveAlbums(store.albums.filter((a) => a.id !== id));
}

export async function createInquiry(input: {
  intent: InquiryIntent;
  sender_name: string;
  sender_email: string;
  project_name?: string;
  city_date?: string;
  message: string;
}): Promise<Inquiry> {
  if (isSupabaseConfigured()) {
    try {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("inquiries")
        .insert({
          intent: input.intent,
          sender_name: input.sender_name,
          sender_email: input.sender_email,
          project_name: input.project_name || "",
          city_date: input.city_date || "",
          message: input.message,
          status: "new" as InquiryStatus,
          private_note: "",
        })
        .select()
        .single();
      if (!error && data) return data as Inquiry;
    } catch {
      /* fall through */
    }
  }
  return localCreateInquiry(input);
}

export async function updateInquiry(
  id: string,
  patch: Partial<Pick<Inquiry, "status" | "private_note">>,
): Promise<Inquiry | null> {
  if (isSupabaseConfigured()) {
    try {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("inquiries")
        .update(patch)
        .eq("id", id)
        .select()
        .single();
      if (!error && data) return data as Inquiry;
    } catch {
      /* fall through */
    }
  }
  return localUpdateInquiry(id, patch);
}

export async function deleteInquiry(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    try {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const { error } = await supabase.from("inquiries").delete().eq("id", id);
      if (!error) return true;
    } catch {
      /* fall through */
    }
  }
  return localDeleteInquiry(id);
}

export async function subscribeNewsletter(input: {
  email: string;
  lang: "pl" | "en";
  source?: string;
}): Promise<NewsletterSubscriber | { exists: true }> {
  if (isSupabaseConfigured()) {
    try {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const email = input.email.trim().toLowerCase();
      const { data, error } = await supabase
        .from("newsletter_subscribers")
        .insert({
          email,
          lang: input.lang,
          source: input.source || "website",
        })
        .select()
        .single();
      if (error?.code === "23505") return { exists: true };
      if (!error && data) return data as NewsletterSubscriber;
    } catch {
      /* fall through */
    }
  }
  return localSubscribeNewsletter(input);
}

export async function deleteSubscriber(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    try {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const { error } = await supabase.from("newsletter_subscribers").delete().eq("id", id);
      if (!error) return true;
    } catch {
      /* fall through */
    }
  }
  return localDeleteSubscriber(id);
}

export async function getUnreadInquiryCount(): Promise<number> {
  const store = await getCmsStore();
  return store.inquiries.filter((i) => i.status === "new").length;
}

export { newId };
