export const HOMEPAGE_SECTION_IDS = [
  "hero",
  "projekty",
  "odsluch",
  "koncerty",
  "dyskografia",
  "edukacja",
  "epk",
  "kontakt",
] as const;

export type HomepageSectionId = (typeof HOMEPAGE_SECTION_IDS)[number];

export const DEFAULT_SECTION_ORDER: HomepageSectionId[] = [...HOMEPAGE_SECTION_IDS];

export const SECTION_LABELS_PL: Record<HomepageSectionId, string> = {
  hero: "Hero / Premiera",
  projekty: "Projekty",
  odsluch: "Odsłuch",
  koncerty: "Koncerty",
  dyskografia: "Dyskografia",
  edukacja: "Filozofia / Edukacja",
  epk: "EPK",
  kontakt: "Kontakt",
};

export const SECTION_LABELS_EN: Record<HomepageSectionId, string> = {
  hero: "Hero / Featured",
  projekty: "Projects",
  odsluch: "Listening",
  koncerty: "Concerts",
  dyskografia: "Discography",
  edukacja: "Philosophy / Education",
  epk: "EPK",
  kontakt: "Contact",
};

/** Nav items follow CMS order; hero stays on logo, odsłuch is linked from CTAs. */
export const NAV_SECTION_IDS = [
  "projekty",
  "koncerty",
  "dyskografia",
  "edukacja",
  "epk",
  "kontakt",
] as const satisfies readonly HomepageSectionId[];

export type SectionSurface = "papier" | "bialy" | "ciepla" | "ciemna";

/** Fixed surface per section so reorder keeps identity (and avoids a flat cream page). */
export const SECTION_SURFACES: Record<HomepageSectionId, SectionSurface> = {
  hero: "papier",
  projekty: "bialy",
  odsluch: "ciemna",
  koncerty: "ciepla",
  dyskografia: "bialy",
  edukacja: "ciepla",
  epk: "papier",
  kontakt: "bialy",
};

export function isHomepageSectionId(value: string): value is HomepageSectionId {
  return (HOMEPAGE_SECTION_IDS as readonly string[]).includes(value);
}

export function normalizeSectionOrder(
  order: string[] | null | undefined,
): HomepageSectionId[] {
  const seen = new Set<HomepageSectionId>();
  const next: HomepageSectionId[] = [];

  for (const raw of order ?? []) {
    if (!isHomepageSectionId(raw) || seen.has(raw)) continue;
    seen.add(raw);
    next.push(raw);
  }

  for (const id of DEFAULT_SECTION_ORDER) {
    if (!seen.has(id)) next.push(id);
  }

  return next;
}

export function surfaceClass(surface: SectionSurface): string {
  switch (surface) {
    case "bialy":
      return "bg-[var(--bialy)]";
    case "ciepla":
      return "bg-[var(--powierzchnia-ciepla)]";
    case "ciemna":
      return "bg-[var(--ciemna-sekcja)]";
    case "papier":
    default:
      return "bg-[var(--papier)]";
  }
}
