import { NextResponse } from "next/server";
import { requireAdminResponse, zodErrorResponse } from "@/lib/cms/api-helpers";
import { concertsPutSchema } from "@/lib/cms/schemas";
import { saveConcerts } from "@/lib/cms/repository";

export async function PUT(request: Request) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = concertsPutSchema.safeParse(body);
  if (!parsed.success) return zodErrorResponse(parsed.error);

  const concerts = await saveConcerts(parsed.data.concerts);
  return NextResponse.json({ concerts });
}