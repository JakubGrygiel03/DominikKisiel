import { NextResponse } from "next/server";
import {
  createDemoSessionToken,
  DEMO_SESSION_COOKIE,
  verifyDemoPassword,
} from "@/lib/cms/auth";
import { isAllowedAdminEmail, isSupabaseConfigured } from "@/lib/cms/env";
import { adminLoginSchema } from "@/lib/cms/schemas";
import { zodErrorResponse } from "@/lib/cms/api-helpers";
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
} from "@/lib/security/rate-limit";

const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX = 8;

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (!checkRateLimit(`login:${ip}`, LOGIN_MAX, LOGIN_WINDOW_MS)) {
    return rateLimitResponse();
  }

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
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        return NextResponse.json(
          { error: "Nieprawidłowy e-mail lub hasło" },
          { status: 401 },
        );
      }
      if (!isAllowedAdminEmail(data.user?.email)) {
        await supabase.auth.signOut();
        return NextResponse.json(
          { error: "Nieprawidłowy e-mail lub hasło" },
          { status: 401 },
        );
      }
      return NextResponse.json({ ok: true, mode: "supabase" });
    } catch {
      return NextResponse.json({ error: "Auth failed" }, { status: 500 });
    }
  }

  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      {
        error:
          "Supabase is not configured. Demo login is disabled in production.",
      },
      { status: 503 },
    );
  }

  if (!verifyDemoPassword(password)) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  // Demo sessions only exist outside production (guarded above).
  const response = NextResponse.json({ ok: true, mode: "demo" });
  response.cookies.set(DEMO_SESSION_COOKIE, createDemoSessionToken(password), {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
  return response;
}
