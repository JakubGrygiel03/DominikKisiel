import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/cms/auth";
import { deleteProject } from "@/lib/cms/repository";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Unauthorized" }, { status: auth.status });
  }
  const { id } = await context.params;
  await deleteProject(id);
  return NextResponse.json({ ok: true });
}
