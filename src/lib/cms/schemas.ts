import { z } from "zod";

/**
 * Accepts "" , a same-origin relative path starting with `/` (not `//`),
 * or an absolute http(s) URL. Rejects javascript:/data:/vbscript: etc.
 */
export function safeUrlSchema(max: number) {
  return z
    .string()
    .max(max)
    .refine(
      (value) => {
        const trimmed = value.trim();
        if (trimmed === "") return true;
        if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
        try {
          const url = new URL(trimmed);
          return url.protocol === "http:" || url.protocol === "https:";
        } catch {
          return false;
        }
      },
      { message: "Invalid URL" },
    );
}

export const contactSchema = z.object({
  intent: z.enum(["booking", "workshops", "media", "collaboration"]),
  sender_name: z.string().min(2).max(120),
  sender_email: z.string().email().max(200),
  project_name: z.string().max(200).optional().default(""),
  city_date: z.string().max(200).optional().default(""),
  message: z.string().min(10).max(5000),
  /** Honeypot — must stay empty for real humans. */
  website: z.string().max(200).optional().default(""),
});

export const newsletterSchema = z.object({
  email: z.string().email().max(200),
  lang: z.enum(["pl", "en"]).default("pl"),
  source: z.string().max(100).optional().default("website"),
  /** Honeypot — must stay empty for real humans. */
  website: z.string().max(200).optional().default(""),
});

export const demoLoginSchema = z.object({
  password: z.string().min(1).max(100),
});

export const inquiryUpdateSchema = z.object({
  status: z.enum(["new", "in_progress", "closed"]).optional(),
  private_note: z.string().max(5000).optional(),
});

export const adminLoginSchema = z.object({
  email: z.string().email().max(200).optional(),
  password: z.string().min(1).max(200),
});

export const projectSchema = z.object({
  id: z.string().min(1),
  tag: z.string().max(80),
  title_pl: z.string().max(300),
  title_en: z.string().max(300),
  subtitle: z.string().max(300),
  lineup: z.string().max(2000),
  description_pl: z.string().max(8000),
  description_en: z.string().max(8000),
  sort_order: z.number().int(),
  is_visible: z.boolean(),
});

export const projectsPutSchema = z.object({
  projects: z.array(projectSchema),
});

export const concertSchema = z.object({
  id: z.string().min(1),
  event_date: z.string().max(20),
  event_time: z.string().max(20),
  city: z.string().max(120),
  venue: z.string().max(200),
  project_name: z.string().max(200),
  details_pl: z.string().max(2000),
  details_en: z.string().max(2000),
  ticket_url: safeUrlSchema(500),
  event_url: safeUrlSchema(500).optional().default(""),
  kind: z.enum(["upcoming", "archive"]),
  status: z.enum(["published", "draft"]),
  sort_order: z.number().int(),
});

export const concertsPutSchema = z.object({
  concerts: z.array(concertSchema),
});

export const albumSchema = z.object({
  id: z.string().min(1),
  title: z.string().max(300),
  year: z.string().max(10),
  label: z.string().max(200),
  category: z.enum(["autorskie", "wspolprace"]),
  ensemble: z.string().max(300),
  description_pl: z.string().max(4000),
  description_en: z.string().max(4000),
  cover_url: safeUrlSchema(2000),
  bandcamp_url: safeUrlSchema(500),
  bandcamp_album_id: z.string().max(100),
  spotify_url: safeUrlSchema(500),
  is_featured_hero: z.boolean(),
  is_vibrant_records: z.boolean().optional().default(false),
  sort_order: z.number().int(),
});

export const albumsPutSchema = z.object({
  albums: z.array(albumSchema),
});

const riderItemSchema = z.object({
  id: z.string(),
  text_pl: z.string(),
  text_en: z.string(),
  sort_order: z.number().int(),
});

const awardItemSchema = z.object({
  id: z.string(),
  text_pl: z.string(),
  text_en: z.string(),
});

const mediaMentionSchema = z.object({
  id: z.string(),
  outlet: z.string(),
  title_pl: z.string(),
  title_en: z.string(),
  url: safeUrlSchema(2000),
});

const pressQuoteSchema = z.object({
  id: z.string(),
  quote_pl: z.string(),
  quote_en: z.string(),
  source: z.string(),
});

export const siteSettingsPatchSchema = z
  .object({
    hero_eyebrow_pl: z.string().max(200).optional(),
    hero_eyebrow_en: z.string().max(200).optional(),
    hero_title_pl: z.string().max(500).optional(),
    hero_title_en: z.string().max(500).optional(),
    hero_subtitle_pl: z.string().max(1000).optional(),
    hero_subtitle_en: z.string().max(1000).optional(),
    featured_release_label_pl: z.string().max(200).optional(),
    featured_release_label_en: z.string().max(200).optional(),
    featured_release_visible: z.boolean().optional(),
    portrait_url: safeUrlSchema(2000).optional(),
    portrait_caption_pl: z.string().max(500).optional(),
    portrait_caption_en: z.string().max(500).optional(),
    portrait_year: z.string().max(20).optional(),
    philosophy_heading_pl: z.string().max(300).optional(),
    philosophy_heading_en: z.string().max(300).optional(),
    philosophy_p1_pl: z.string().max(4000).optional(),
    philosophy_p1_en: z.string().max(4000).optional(),
    philosophy_p2_pl: z.string().max(4000).optional(),
    philosophy_p2_en: z.string().max(4000).optional(),
    patronite_title_pl: z.string().max(200).optional(),
    patronite_title_en: z.string().max(200).optional(),
    patronite_description_pl: z.string().max(2000).optional(),
    patronite_description_en: z.string().max(2000).optional(),
    patronite_url: safeUrlSchema(500).optional(),
    bio_short_pl: z.string().max(8000).optional(),
    bio_short_en: z.string().max(8000).optional(),
    bio_long_pl: z.string().max(20000).optional(),
    bio_long_en: z.string().max(20000).optional(),
    stages_strip_pl: z.string().max(2000).optional(),
    stages_strip_en: z.string().max(2000).optional(),
    rider_items: z.array(riderItemSchema).optional(),
    rider_pdf_url: safeUrlSchema(2000).optional(),
    press_photos_url: safeUrlSchema(2000).optional(),
    press_photos_credit: z.string().max(500).optional(),
    awards: z.array(awardItemSchema).optional(),
    media_mentions: z.array(mediaMentionSchema).optional(),
    press_quotes: z.array(pressQuoteSchema).optional(),
    booking_email: z.string().max(200).optional(),
    management_line_pl: z.string().max(300).optional(),
    management_line_en: z.string().max(300).optional(),
    contract_note_pl: z.string().max(1000).optional(),
    contract_note_en: z.string().max(1000).optional(),
    city_country_pl: z.string().max(200).optional(),
    city_country_en: z.string().max(200).optional(),
    bandcamp_url: safeUrlSchema(500).optional(),
    spotify_url: safeUrlSchema(500).optional(),
    spotify_embed_url: safeUrlSchema(1000).optional(),
    youtube_url: safeUrlSchema(500).optional(),
    youtube_video_url: safeUrlSchema(1000).optional(),
    instagram_url: safeUrlSchema(500).optional(),
    facebook_url: safeUrlSchema(500).optional(),
    seo_title_pl: z.string().max(200).optional(),
    seo_title_en: z.string().max(200).optional(),
    seo_description_pl: z.string().max(500).optional(),
    seo_description_en: z.string().max(500).optional(),
    section_order: z
      .array(
        z.enum([
          "hero",
          "projekty",
          "odsluch",
          "koncerty",
          "dyskografia",
          "edukacja",
          "epk",
          "kontakt",
        ]),
      )
      .min(1)
      .max(8)
      .optional(),
    updated_at: z.string().optional(),
  })
  .strip();
