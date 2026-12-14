import { HomePage } from "@/components/site/HomePage";
import { getPublicStore } from "@/lib/cms/repository";

export const dynamic = "force-dynamic";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Person", "MusicGroup"],
  name: "Dominik Kisiel",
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
  award: "Fryderyk Award (Szymon Zawodny Quintet — Zero Waste)",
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

export default async function Page() {
  const store = await getPublicStore();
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
