import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "crypto";
import { getDemoPassword, isAllowedAdminEmail, isSupabaseConfigured } from "./env";

export const DEMO_SESSION_COOKIE = "dk_demo_session";

function hashPassword(password: string): string {
  return createHash("sha256").update(`dk-demo:${password}`).digest("hex");
}

export function createDemoSessionToken(password: string): string {
  return hashPassword(password);
}

export function verifyDemoPassword(password: string): boolean {
  const demoPassword = getDemoPassword();
  if (!demoPassword) return false;
  const expected = hashPassword(demoPassword);
  const actual = hashPassword(password);
  try {
    return timingSafeEqual(Buffer.from(expected), Buffer.from(actual));
  } catch {
    return false;
  }
}

export function verifyDemoSessionToken(token: string | undefined): boolean {
  const demoPassword = getDemoPassword();
  if (!token || !demoPassword) return false;
  const expected = createDemoSessionToken(demoPassword);
  try {
    return timingSafeEqual(Buffer.from(token), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function isDemoAuthenticated(): Promise<boolean> {
  if (process.env.NODE_ENV === "production") return false;
  const jar = await cookies();
  return verifyDemoSessionToken(jar.get(DEMO_SESSION_COOKIE)?.value);
}

export async function requireAdmin(): Promise<{ ok: true } | { ok: false; status: number }> {
  if (isSupabaseConfigured()) {
    try {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const { data } = await supabase.auth.getUser();
      if (data.user && isAllowedAdminEmail(data.user.email)) return { ok: true };
      return { ok: false, status: 401 };
    } catch {
      return { ok: false, status: 401 };
    }
  }

  if (process.env.NODE_ENV === "production") {
    return { ok: false, status: 401 };
  }

  if (await isDemoAuthenticated()) return { ok: true };
  return { ok: false, status: 401 };
}

export async function getAuthMode(): Promise<"supabase" | "demo"> {
  return isSupabaseConfigured() ? "supabase" : "demo";
}
