import { NextResponse } from "next/server";
import { getCmsStore } from "@/lib/cms/repository";

export async function GET() {
  const store = await getCmsStore();
  // Public payload — omit private inquiry notes / raw inbox if needed
  return NextResponse.json({
    store: {
      settings: store.settings,
      projects: store.projects.filter((p) => p.is_visible),
      concerts: store.concerts.filter((c) => c.status === "published"),
      albums: store.albums,
    },
  });
}
