import { NextResponse } from "next/server";
import { requireAdminResponse, zodErrorResponse } from "@/lib/cms/api-helpers";
import { projectsPutSchema } from "@/lib/cms/schemas";
import { saveProjects } from "@/lib/cms/repository";

export async function PUT(request: Request) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = projectsPutSchema.safeParse(body);
  if (!parsed.success) return zodErrorResponse(parsed.error);

  const projects = await saveProjects(parsed.data.projects);
  return NextResponse.json({ projects });
}