"use client";

import type { ReactNode } from "react";

export function AdminCard({
  title,
  children,
  className = "",
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-xl border border-[var(--obramowanie)] bg-bialy p-5 shadow-sm ${className}`}
    >
      {title ? (
        <h2 className="font-serif text-xl font-medium text-czarny mb-4">{title}</h2>
      ) : null}
      {children}
    </section>
  );
}

export function AdminLabel({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-[0.65rem] uppercase tracking-wider text-tekst-pomocniczy block mb-1.5">
      {children}
    </span>
  );
}

export function AdminInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full rounded-lg border border-[var(--obramowanie)] bg-bialy px-3 py-2 text-sm text-czarny focus-ring placeholder:text-tekst-pomocniczy/70 ${props.className ?? ""}`}
    />
  );
}

export function AdminTextarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`w-full rounded-lg border border-[var(--obramowanie)] bg-bialy px-3 py-2 text-sm text-czarny focus-ring min-h-[100px] placeholder:text-tekst-pomocniczy/70 ${props.className ?? ""}`}
    />
  );
}

export function AdminSelect(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`w-full rounded-lg border border-[var(--obramowanie)] bg-bialy px-3 py-2 text-sm text-czarny focus-ring ${props.className ?? ""}`}
    />
  );
}

export function AdminButton({
  variant = "primary",
  children,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "danger" | "secondary";
}) {
  const variants = {
    primary:
      "bg-czerwony text-white hover:bg-[var(--czerwony-hover)] border border-transparent",
    secondary:
      "bg-powierzchnia-ciepla text-czarny border border-[var(--obramowanie)] hover:border-czerwony/40",
    ghost: "bg-transparent text-czarny border border-[var(--obramowanie)] hover:border-czerwony/50",
    danger: "bg-blad text-white border border-transparent hover:opacity-90",
  };
  const { type = "button", ...rest } = props;
  return (
    <button
      type={type}
      {...rest}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition focus-ring disabled:opacity-50 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

export function AdminToast({ message, tone }: { message: string; tone: "ok" | "err" }) {
  return (
    <p
      className={`text-sm rounded-lg px-3 py-2 border ${
        tone === "ok"
          ? "text-sukces border-sukces/30 bg-sukces/10"
          : "text-blad border-blad/30 bg-blad/10"
      }`}
    >
      {message}
    </p>
  );
}