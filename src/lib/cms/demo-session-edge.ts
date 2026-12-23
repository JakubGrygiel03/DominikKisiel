export const DEMO_SESSION_COOKIE = "dk_demo_session";

function getDemoPassword(): string {
  return process.env.ADMIN_DEMO_PASSWORD?.trim() || "";
}

async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(`dk-demo:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifyDemoSessionTokenEdge(token: string | undefined): Promise<boolean> {
  const demoPassword = getDemoPassword();
  if (!token || !demoPassword) return false;
  const expected = await hashPassword(demoPassword);
  if (token.length !== expected.length) return false;
  let mismatch = 0;
  for (let i = 0; i < token.length; i++) {
    mismatch |= token.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return mismatch === 0;
}