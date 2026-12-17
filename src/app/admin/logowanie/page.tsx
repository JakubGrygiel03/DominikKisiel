import { Suspense } from "react";
import { getAuthMode } from "@/lib/cms/auth";
import { getDemoPassword } from "@/lib/cms/env";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const mode = await getAuthMode();
  const demoPasswordHint =
    process.env.NODE_ENV === "production" ? "" : getDemoPassword();

  return (
    <Suspense fallback={<div className="text-sm text-tekst-pomocniczy">Ładowanie…</div>}>
      <LoginForm mode={mode} demoPasswordHint={demoPasswordHint} />
    </Suspense>
  );
}
