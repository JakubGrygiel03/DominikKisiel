export type Lang = "pl" | "en";

export type LocalizedString = {
  pl: string;
  en: string;
};

export type Project = {
  id: string;
  tag: string;
  title_pl: string;
  title_en: string;
  subtitle: string;
  lineup: string;
  description_pl: string;
  description_en: string;
  sort_order: number;
  is_visible: boolean;
};

export type ConcertKind = "upcoming" | "archive";
export type ConcertStatus = "published" | "draft";

export type Concert = {
  id: string;
  event_date: string;
  event_time: string;
  city: string;
  venue: string;
  project_name: string;
  details_pl: string;
  details_en: string;
  /** Optional primary CTA — „Bilety”. */
  ticket_url: string;
  /** Optional secondary CTA — „Wydarzenie”. */
  event_url: string;
  kind: ConcertKind;
  status: ConcertStatus;
  sort_order: number;
};

export type AlbumCategory = "autorskie" | "wspolprace";

export type Album = {
  id: string;
  title: string;
  year: string;
  label: string;
  category: AlbumCategory;
  ensemble: string;
  description_pl: string;
  description_en: string;
  cover_url: string;
  bandcamp_url: string;
  bandcamp_album_id: string;
  spotify_url: string;
  is_featured_hero: boolean;
  /** Autorska wytwórnia Dominika Kisiela — filtr / badge Vibrant Records. */
  is_vibrant_records: boolean;
  sort_order: number;
};

export type InquiryIntent =
  | "booking"
  | "workshops"
  | "media"
  | "collaboration";

export type InquiryStatus = "new" | "in_progress" | "closed";

export type Inquiry = {
  id: string;
  created_at: string;
  intent: InquiryIntent;
  sender_name: string;
  sender_email: string;
  project_name: string;
  city_date: string;
  message: string;
  status: InquiryStatus;
  private_note: string;
  is_demo?: boolean;
};

export type NewsletterSubscriber = {
  id: string;
  created_at: string;
  email: string;
  lang: Lang;
  source: string;
};

export type AwardItem = {
  id: string;
  text_pl: string;
  text_en: string;
};

export type MediaMention = {
  id: string;
  outlet: string;
  title_pl: string;
  title_en: string;
  url: string;
};

export type PressQuote = {
  id: string;
  quote_pl: string;
  quote_en: string;
  source: string;
};

export type RiderItem = {
  id: string;
  text_pl: string;
  text_en: string;
  sort_order: number;
};

export type SiteSettings = {
  hero_eyebrow_pl: string;
  hero_eyebrow_en: string;
  hero_title_pl: string;
  hero_title_en: string;
  hero_subtitle_pl: string;
  hero_subtitle_en: string;
  featured_release_label_pl: string;
  featured_release_label_en: string;
  featured_release_visible: boolean;
  portrait_url: string;
  portrait_caption_pl: string;
  portrait_caption_en: string;
  portrait_year: string;
  philosophy_heading_pl: string;
  philosophy_heading_en: string;
  philosophy_p1_pl: string;
  philosophy_p1_en: string;
  philosophy_p2_pl: string;
  philosophy_p2_en: string;
  patronite_title_pl: string;
  patronite_title_en: string;
  patronite_description_pl: string;
  patronite_description_en: string;
  patronite_url: string;
  bio_short_pl: string;
  bio_short_en: string;
  bio_long_pl: string;
  bio_long_en: string;
  stages_strip_pl: string;
  stages_strip_en: string;
  rider_items: RiderItem[];
  rider_pdf_url: string;
  press_photos_url: string;
  press_photos_credit: string;
  awards: AwardItem[];
  media_mentions: MediaMention[];
  press_quotes: PressQuote[];
  booking_email: string;
  management_line_pl: string;
  management_line_en: string;
  contract_note_pl: string;
  contract_note_en: string;
  city_country_pl: string;
  city_country_en: string;
  bandcamp_url: string;
  spotify_url: string;
  spotify_embed_url: string;
  youtube_url: string;
  /** Embeddable YouTube watch/shorts/@ URL for #odsluch (editable in CMS). */
  youtube_video_url: string;
  instagram_url: string;
  facebook_url: string;
  seo_title_pl: string;
  seo_title_en: string;
  seo_description_pl: string;
  seo_description_en: string;
  /** Public homepage section order (Nav/Footer stay fixed). */
  section_order: string[];
  updated_at: string;
};

export type CmsStore = {
  settings: SiteSettings;
  projects: Project[];
  concerts: Concert[];
  albums: Album[];
  inquiries: Inquiry[];
  newsletter: NewsletterSubscriber[];
};

/** Public payload — never includes inquiries or newsletter. */
export type PublicCmsStore = {
  settings: SiteSettings;
  projects: Project[];
  concerts: Concert[];
  albums: Album[];
};
