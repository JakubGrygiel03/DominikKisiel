import type { Metadata } from "next";
import { PressKitView } from "@/components/site/PressKitView";
import { getPublicStore } from "@/lib/cms/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Press Kit",
  description:
    "Press Kit / Media Pack Dominika Kisiela — bio, wyróżnienia, dyskografia, linki i kontakt bookingowy.",
  alternates: {
    canonical: "/press-kit",
  },
};

export default async function PressKitPage() {
  const store = await getPublicStore();
  return (
    <PressKitView
      settings={store.settings}
      projects={store.projects}
      albums={store.albums}
    />
  );
}
