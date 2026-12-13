import { NextResponse } from "next/server";
import { requireAdminResponse, zodErrorResponse } from "@/lib/cms/api-helpers";
import { albumsPutSchema } from "@/lib/cms/schemas";
import { saveAlbums } from "@/lib/cms/repository";

export async function PUT(request: Request) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = albumsPutSchema.safeParse(body);
  if (!parsed.success) return zodErrorResponse(parsed.error);

  const albums = await saveAlbums(parsed.data.albums);
  return NextResponse.json({ albums });
}