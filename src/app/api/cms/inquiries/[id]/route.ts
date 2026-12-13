import { NextResponse } from "next/server";
import { requireAdminResponse, zodErrorResponse } from "@/lib/cms/api-helpers";
import { inquiryUpdateSchema } from "@/lib/cms/schemas";
import { deleteInquiry, updateInquiry } from "@/lib/cms/repository";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  const { id } = await params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = inquiryUpdateSchema.safeParse(body);
  if (!parsed.success) return zodErrorResponse(parsed.error);

  const inquiry = await updateInquiry(id, parsed.data);
  if (!inquiry) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ inquiry });
}

export async function DELETE(_request: Request, { params }: Params) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  const { id } = await params;
  const ok = await deleteInquiry(id);
  if (!ok) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}