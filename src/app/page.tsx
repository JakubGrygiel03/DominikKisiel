import type { Metadata } from "next";
import { HomePage } from "@/components/site/HomePage";
import { getSiteUrl } from "@/lib/cms/env";
import { getPublicStore } from "@/lib/cms/repository";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const store = await getPublicStore();
    const title =
      store.settings.seo_title_pl?.trim() ||
      "Dominik Kisiel — Pianista · Improwizator · Gdańsk";
    const description =
      store.settings.seo_description_pl?.trim() ||
      "Oficjalna strona Dominika Kisiela — pianisty jazzowego, improwizatora i wykładowcy Akademii Muzycznej w Gdańsku.";
    return { title, description };
  } catch {
    return {
      title: "Dominik Kisiel — Pianista · Improwizator · Gdańsk",
      description:
        "Oficjalna strona Dominika Kisiela — pianisty jazzowego, improwizatora i wykładowcy Akademii Muzycznej w Gdańsku.",
    };
  }
}

export default async function Page() {
  const store = await getPublicStore();
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dominik Kisiel",
    url: siteUrl,
    image: `${siteUrl}/images/dominik-hero.jpg`,
    birthDate: "1994",
    birthPlace: {
      "@type": "Place",
      name: "Lublin",
      addressCountry: "PL",
    },
    homeLocation: {
      "@type": "Place",
      name: "Gdańsk",
      addressCountry: "PL",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Stanisław Moniuszko Academy of Music in Gdańsk",
    },
    award:
      "Fryderyk Award 2025 — Jazz Phonographic Debut of the Year (Szymon Zawodny Quintet — Zero Waste)",
    jobTitle: "Jazz pianist, improviser, composer",
    sameAs: [
      "https://dominikkisiel.bandcamp.com",
      "https://open.spotify.com/artist/0z9KFAGvboZjTA1Li0OYuJ",
      "https://www.youtube.com/@DominikKisielPiano",
      "https://www.instagram.com/dominik.kisiel.piano/",
      "https://www.facebook.com/dominikkisielpiano/",
      "https://patronite.pl/dominikkisiel",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePage store={store} />
    </>
  );
}
