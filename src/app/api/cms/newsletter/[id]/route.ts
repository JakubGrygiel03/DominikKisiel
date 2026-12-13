import { NextResponse } from "next/server";
import { requireAdminResponse } from "@/lib/cms/api-helpers";
import { deleteSubscriber } from "@/lib/cms/repository";

type Params = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, { params }: Params) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  const { id } = await params;
  const ok = await deleteSubscriber(id);
  if (!ok) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}