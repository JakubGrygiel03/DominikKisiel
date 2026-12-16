"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { AdminButton, AdminInput, AdminLabel, AdminToast } from "@/components/admin/ui";

export function LoginForm({
  mode,
  demoPasswordHint,
}: {
  mode: "demo" | "supabase";
  demoPasswordHint: string;
}) {
  const router = useRouter();
  const search = useSearchParams();
  const rawNext = search.get("next") || "/admin";
  const next =
    rawNext.startsWith("/admin") && !rawNext.startsWith("//") ? rawNext : "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(passwordValue?: string) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/cms/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: mode === "supabase" ? email : undefined,
          password: passwordValue ?? password,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Logowanie nie powiodło się");
        return;
      }
      router.push(next);
      router.refresh();
    } catch {
      setError("Błąd połączenia");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      className="w-full max-w-md space-y-4 rounded-2xl border border-[var(--obramowanie)] bg-bialy p-8 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
    >
      <div className="text-center mb-6">
        <p className="font-serif text-3xl text-czarny">Dominik Kisiel</p>
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-tekst-pomocniczy mt-2">
          Studio CMS
        </p>
      </div>

      {mode === "supabase" ? (
        <div>
          <AdminLabel>E-mail</AdminLabel>
          <AdminInput
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
      ) : null}

      <div>
        <AdminLabel>Hasło</AdminLabel>
        <AdminInput
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {mode === "demo" && Boolean(demoPasswordHint) ? (
          <p className="mt-2 text-xs text-tekst-pomocniczy">
            Podpowiedź lokalna: <span className="font-mono">{demoPasswordHint}</span>
          </p>
        ) : null}
      </div>

      {error ? <AdminToast message={error} tone="err" /> : null}

      <AdminButton type="submit" className="w-full" disabled={busy}>
        {busy ? "Logowanie…" : "Zaloguj"}
      </AdminButton>

      {mode === "demo" && Boolean(demoPasswordHint) ? (
        <AdminButton
          type="button"
          variant="secondary"
          className="w-full"
          disabled={busy}
          onClick={() => {
            setPassword(demoPasswordHint);
            void submit(demoPasswordHint);
          }}
        >
          Wejdź w trybie podglądu lokalnego (Demo)
        </AdminButton>
      ) : null}
    </form>
  );
}