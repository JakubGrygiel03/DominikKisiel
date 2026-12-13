import { NextResponse } from "next/server";
import { requireAdminResponse, zodErrorResponse } from "@/lib/cms/api-helpers";
import { siteSettingsPatchSchema } from "@/lib/cms/schemas";
import { updateSettings } from "@/lib/cms/repository";

export async function PATCH(request: Request) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = siteSettingsPatchSchema.safeParse(body);
  if (!parsed.success) return zodErrorResponse(parsed.error);

  const settings = await updateSettings(parsed.data);
  return NextResponse.json({ settings });
}