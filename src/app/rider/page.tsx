import type { Metadata } from "next";
import { RiderView } from "@/components/site/RiderView";
import { getPublicStore } from "@/lib/cms/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Rider techniczny",
  description:
    "Rider techniczny Dominika Kisiela — wymagania dla Solo Piano oraz Kwartetu / Tria.",
  alternates: {
    canonical: "/rider",
  },
};

export default async function RiderPage() {
  const store = await getPublicStore();
  return <RiderView settings={store.settings} />;
}
