export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export function getDemoPassword(): string {
  return process.env.ADMIN_DEMO_PASSWORD || "dominik2026";
}

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || "https://kisieldominik.pl";
}

/** Comma-separated allowlist from `ADMIN_ALLOWED_EMAILS` (lowercase/trimmed). Empty = no restriction. */
export function getAllowedAdminEmails(): string[] {
  const raw = process.env.ADMIN_ALLOWED_EMAILS ?? "";
  return raw
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * When `ADMIN_ALLOWED_EMAILS` is set, only listed emails may access admin.
 * When empty/unset, keep previous behaviour (any authenticated Supabase user).
 */
export function isAllowedAdminEmail(email?: string | null): boolean {
  const allowed = getAllowedAdminEmails();
  if (allowed.length === 0) return true;
  if (!email) return false;
  return allowed.includes(email.trim().toLowerCase());
}
