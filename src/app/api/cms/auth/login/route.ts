import { NextResponse } from "next/server";
import {
  createDemoSessionToken,
  DEMO_SESSION_COOKIE,
  verifyDemoPassword,
} from "@/lib/cms/auth";
import { isSupabaseConfigured } from "@/lib/cms/env";
import { adminLoginSchema } from "@/lib/cms/schemas";
import { zodErrorResponse } from "@/lib/cms/api-helpers";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = adminLoginSchema.safeParse(body);
  if (!parsed.success) return zodErrorResponse(parsed.error);

  const { email, password } = parsed.data;

  if (isSupabaseConfigured()) {
    if (!email) {
      return NextResponse.json(
        { error: "Email is required for Supabase login" },
        { status: 400 },
      );
    }
    try {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 401 });
      }
      return NextResponse.json({ ok: true, mode: "supabase" });
    } catch {
      return NextResponse.json({ error: "Auth failed" }, { status: 500 });
    }
  }

  if (!verifyDemoPassword(password)) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true, mode: "demo" });
  response.cookies.set(DEMO_SESSION_COOKIE, createDemoSessionToken(password), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
  return response;
}