import { NextResponse } from "next/server";
import { getPublicStore } from "@/lib/cms/repository";

export async function GET() {
  const store = await getPublicStore();
  return NextResponse.json({ store });
}
