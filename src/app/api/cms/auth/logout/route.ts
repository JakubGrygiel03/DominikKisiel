import { NextResponse } from "next/server";
import { DEMO_SESSION_COOKIE } from "@/lib/cms/auth";
import { isSupabaseConfigured } from "@/lib/cms/env";
import { requireAdminResponse } from "@/lib/cms/api-helpers";

export async function POST() {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  if (isSupabaseConfigured()) {
    try {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      await supabase.auth.signOut();
    } catch {
      /* ignore */
    }
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(DEMO_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}