import type { Metadata } from "next";
import { RiderView } from "@/components/site/RiderView";
import { getCmsStore } from "@/lib/cms/repository";

export const metadata: Metadata = {
  title: "Rider techniczny",
};

export default async function RiderPage() {
  const store = await getCmsStore();
  return <RiderView settings={store.settings} />;
}