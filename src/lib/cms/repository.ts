import { revalidatePath } from "next/cache";
import { normalizeSectionOrder } from "@/lib/site/sections";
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
  PublicCmsStore,
  SiteSettings,
} from "./types";

function revalidatePublic() {
  try {
    revalidatePath("/");
    revalidatePath("/rider");
    revalidatePath("/press-kit");
  } catch {
    /* ignore outside request context */
  }
}

function normalizeSettings(settings: SiteSettings): SiteSettings {
  return {
    ...settings,
    section_order: normalizeSectionOrder(settings.section_order),
    youtube_video_url: settings.youtube_video_url || settings.youtube_url || "",
    management_line_pl: settings.management_line_pl || "Management & Booking: Jakub Grygiel",
    management_line_en: settings.management_line_en || "Management & Booking: Jakub Grygiel",
    contract_note_pl:
      settings.contract_note_pl ||
      "Koncerty realizowane na podstawie umowy o dzieło. ZAiKS po stronie organizatora.",
    contract_note_en:
      settings.contract_note_en ||
      "Concerts are performed under a contract for a specific work (umowa o dzieło). ZAiKS clearance is the organiser’s responsibility.",
    booking_email: settings.booking_email || "booking@kisieldominik.pl",
  };
}

function normalizeConcert(concert: Concert): Concert {
  return {
    ...concert,
    ticket_url: concert.ticket_url || "",
    event_url: concert.event_url || "",
  };
}

function normalizeAlbum(album: Album): Album {
  const label = album.label ?? "";
  return {
    ...album,
    label,
    is_vibrant_records:
      typeof album.is_vibrant_records === "boolean"
        ? album.is_vibrant_records
        : /vibrant\s*records/i.test(label),
  };
}

function normalizeProjectLineup(project: Project): Project {
  return {
    ...project,
    lineup: (project.lineup || "")
      .replace(/flet barokowy/gi, "flety")
      .replace(/baroque flute/gi, "flutes"),
  };
}

function toPublicStore(store: CmsStore): PublicCmsStore {
  return {
    settings: normalizeSettings(store.settings),
    projects: store.projects.filter((p) => p.is_visible).map(normalizeProjectLineup),
    concerts: store.concerts
      .filter((c) => c.status === "published")
      .map(normalizeConcert),
    albums: store.albums.map(normalizeAlbum),
  };
}

/* ───────── Local / Demo implementations ───────── */

async function localGetStore(): Promise<CmsStore> {
  return readLocalStore();
}

async function localUpdateSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
  const store = await readLocalStore();
  store.settings = normalizeSettings({
    ...store.settings,
    ...patch,
    updated_at: new Date().toISOString(),
  });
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

/* ───────── Supabase implementations ───────── */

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
    settings: normalizeSettings({
      ...(row as unknown as SiteSettings),
      rider_items: (row.rider_items as SiteSettings["rider_items"]) || [],
      awards: (row.awards as SiteSettings["awards"]) || [],
      media_mentions: (row.media_mentions as SiteSettings["media_mentions"]) || [],
      press_quotes: (row.press_quotes as SiteSettings["press_quotes"]) || [],
    }),
    projects: ((projectsRes.data as Project[]) || []).map(normalizeProjectLineup),
    concerts: ((concertsRes.data as Concert[]) || []).map(normalizeConcert),
    albums: ((albumsRes.data as Album[]) || []).map(normalizeAlbum),
    inquiries: (inquiriesRes.data as Inquiry[]) || [],
    newsletter: (newsletterRes.data as NewsletterSubscriber[]) || [],
  };
}

async function supabaseGetPublicStore(): Promise<PublicCmsStore> {
  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();

  const [settingsRes, projectsRes, concertsRes, albumsRes] = await Promise.all([
    supabase.from("site_settings").select("*").eq("id", 1).single(),
    supabase.from("projects").select("*").eq("is_visible", true).order("sort_order"),
    supabase
      .from("concerts")
      .select("*")
      .eq("status", "published")
      .order("sort_order"),
    supabase.from("albums").select("*").order("sort_order"),
  ]);

  if (settingsRes.error || !settingsRes.data) {
    return toPublicStore(await localGetStore());
  }

  const row = settingsRes.data as Record<string, unknown>;
  return {
    settings: normalizeSettings({
      ...(row as unknown as SiteSettings),
      rider_items: (row.rider_items as SiteSettings["rider_items"]) || [],
      awards: (row.awards as SiteSettings["awards"]) || [],
      media_mentions: (row.media_mentions as SiteSettings["media_mentions"]) || [],
      press_quotes: (row.press_quotes as SiteSettings["press_quotes"]) || [],
    }),
    projects: ((projectsRes.data as Project[]) || []).map(normalizeProjectLineup),
    concerts: ((concertsRes.data as Concert[]) || []).map(normalizeConcert),
    albums: ((albumsRes.data as Album[]) || []).map(normalizeAlbum),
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

export async function getPublicStore(): Promise<PublicCmsStore> {
  if (isSupabaseConfigured()) {
    try {
      return await supabaseGetPublicStore();
    } catch {
      return toPublicStore(await localGetStore());
    }
  }
  return toPublicStore(await localGetStore());
}

export async function updateSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
  if (isSupabaseConfigured()) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("site_settings")
      .update({ ...patch, updated_at: new Date().toISOString() })
      .eq("id", 1)
      .select()
      .single();
    if (error || !data) {
      throw new Error(error?.message || "Failed to update settings");
    }
    revalidatePublic();
    return data as unknown as SiteSettings;
  }
  return localUpdateSettings(patch);
}

export async function saveProjects(projects: Project[]): Promise<Project[]> {
  if (isSupabaseConfigured()) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { error } = await supabase.from("projects").upsert(projects);
    if (error) throw new Error(error.message);
    revalidatePublic();
    return projects;
  }
  return localSaveProjects(projects);
}

export async function saveConcerts(concerts: Concert[]): Promise<Concert[]> {
  if (isSupabaseConfigured()) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { error } = await supabase.from("concerts").upsert(concerts);
    if (error) throw new Error(error.message);
    revalidatePublic();
    return concerts;
  }
  return localSaveConcerts(concerts);
}

export async function saveAlbums(albums: Album[]): Promise<Album[]> {
  if (isSupabaseConfigured()) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { error } = await supabase.from("albums").upsert(albums);
    if (error) throw new Error(error.message);
    revalidatePublic();
    return albums;
  }
  return localSaveAlbums(albums);
}

export async function deleteProject(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) throw new Error(error.message);
    revalidatePublic();
    return;
  }
  const store = await getCmsStore();
  await localSaveProjects(store.projects.filter((p) => p.id !== id));
}

export async function deleteConcert(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { error } = await supabase.from("concerts").delete().eq("id", id);
    if (error) throw new Error(error.message);
    revalidatePublic();
    return;
  }
  const store = await getCmsStore();
  await localSaveConcerts(store.concerts.filter((c) => c.id !== id));
}

export async function deleteAlbum(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { error } = await supabase.from("albums").delete().eq("id", id);
    if (error) throw new Error(error.message);
    revalidatePublic();
    return;
  }
  const store = await getCmsStore();
  await localSaveAlbums(store.albums.filter((a) => a.id !== id));
}

export async function createInquiry(input: {
  intent: InquiryIntent;
  sender_name: string;
  sender_email: string;
  project_name?: string;
  city_date?: string;
  message: string;
}): Promise<Inquiry> {
  if (!isSupabaseConfigured()) {
    return localCreateInquiry(input);
  }

  const payload = {
    intent: input.intent,
    sender_name: input.sender_name,
    sender_email: input.sender_email,
    project_name: input.project_name || "",
    city_date: input.city_date || "",
    message: input.message,
    status: "new" as InquiryStatus,
    private_note: "",
  };

  const { hasServiceRole, createAdminClient } = await import("@/lib/supabase/admin");
  if (hasServiceRole()) {
    const admin = createAdminClient();
    const { data, error } = await admin.from("inquiries").insert(payload).select().single();
    if (error || !data) throw new Error(error?.message || "Failed to create inquiry");
    return data as Inquiry;
  }

  // Anon insert without .select() (RLS allows INSERT, not SELECT)
  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const { error } = await supabase.from("inquiries").insert(payload);
  if (error) throw new Error(error.message);
  return {
    id: newId("inq"),
    created_at: new Date().toISOString(),
    ...payload,
  };
}

export async function updateInquiry(
  id: string,
  patch: Partial<Pick<Inquiry, "status" | "private_note">>,
): Promise<Inquiry | null> {
  if (isSupabaseConfigured()) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("inquiries")
      .update(patch)
      .eq("id", id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as Inquiry;
  }
  return localUpdateInquiry(id, patch);
}

export async function deleteInquiry(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { error } = await supabase.from("inquiries").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return true;
  }
  return localDeleteInquiry(id);
}

export async function subscribeNewsletter(input: {
  email: string;
  lang: "pl" | "en";
  source?: string;
}): Promise<NewsletterSubscriber | { exists: true }> {
  if (!isSupabaseConfigured()) {
    return localSubscribeNewsletter(input);
  }

  const email = input.email.trim().toLowerCase();
  const payload = {
    email,
    lang: input.lang,
    source: input.source || "website",
  };

  const { hasServiceRole, createAdminClient } = await import("@/lib/supabase/admin");
  if (hasServiceRole()) {
    const admin = createAdminClient();
    const { data, error } = await admin
      .from("newsletter_subscribers")
      .insert(payload)
      .select()
      .single();
    if (error?.code === "23505") return { exists: true };
    if (error || !data) throw new Error(error?.message || "Failed to subscribe");
    return data as NewsletterSubscriber;
  }

  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const { error } = await supabase.from("newsletter_subscribers").insert(payload);
  if (error?.code === "23505") return { exists: true };
  if (error) throw new Error(error.message);
  return {
    id: newId("nl"),
    created_at: new Date().toISOString(),
    ...payload,
  };
}

export async function deleteSubscriber(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { error } = await supabase.from("newsletter_subscribers").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return true;
  }
  return localDeleteSubscriber(id);
}

export async function getUnreadInquiryCount(): Promise<number> {
  const store = await getCmsStore();
  return store.inquiries.filter((i) => i.status === "new").length;
}

export { newId };
