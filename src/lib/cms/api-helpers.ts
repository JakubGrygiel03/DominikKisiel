import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { requireAdmin } from "./auth";

export async function requireAdminResponse() {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Unauthorized" }, { status: auth.status });
  }
  return null;
}

export function zodErrorResponse(error: ZodError) {
  return NextResponse.json(
    { error: "Validation failed", details: error.flatten() },
    { status: 400 },
  );
}