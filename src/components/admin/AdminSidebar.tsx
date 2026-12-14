"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Calendar,
  Disc3,
  ExternalLink,
  FileText,
  Heart,
  Inbox,
  LayoutDashboard,
  LogOut,
  Music2,
  Settings,
} from "lucide-react";
import { PwaInstallButton } from "./PwaInstall";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
};

export function AdminSidebar({
  unreadInquiries,
  authMode,
  onNavigate,
}: {
  unreadInquiries: number;
  authMode: "demo" | "supabase";
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const contentItems: NavItem[] = [
    { href: "/admin", label: "Hero", icon: LayoutDashboard },
    { href: "/admin/projekty", label: "Projekty", icon: Music2 },
    { href: "/admin/koncerty", label: "Koncerty", icon: Calendar },
    { href: "/admin/dyskografia", label: "Dyskografia", icon: Disc3 },
    { href: "/admin/filozofia", label: "Filozofia", icon: Heart },
    { href: "/admin/epk", label: "EPK", icon: FileText },
  ];

  const commItems: NavItem[] = [
    {
      href: "/admin/zapytania",
      label: "Zapytania",
      icon: Inbox,
      badge: unreadInquiries,
    },
    { href: "/admin/ustawienia", label: "Ustawienia", icon: Settings },
  ];

  async function handleLogout() {
    await fetch("/api/cms/auth/logout", { method: "POST" });
    router.push("/admin/logowanie");
  }

  function linkClass(href: string) {
    const active =
      href === "/admin"
        ? pathname === "/admin"
        : pathname === href || pathname?.startsWith(`${href}/`);
    return active
      ? "bg-[rgba(250,243,229,0.12)] text-[var(--papier)] border-[rgba(200,168,120,0.35)]"
      : "text-[var(--tekst-ciemne-muted)] border-transparent hover:bg-[rgba(250,243,229,0.06)] hover:text-[var(--papier)]";
  }

  function renderGroup(title: string, items: NavItem[]) {
    return (
      <div className="mb-6">
        <p className="mb-2 px-3 font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[var(--ceglany)]">
          {title}
        </p>
        <ul className="space-y-1">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition ${linkClass(item.href)}`}
                >
                  <Icon className="h-4 w-4 shrink-0 opacity-90" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && item.badge > 0 ? (
                    <span className="min-w-[1.25rem] rounded-full bg-[var(--ceglany)] px-1.5 py-0.5 text-center font-mono text-[10px] font-bold text-[var(--ciemna-sekcja)]">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <aside className="flex h-full w-[260px] shrink-0 flex-col border-r border-[var(--obramowanie-ciemne)] bg-[var(--ciemna-sekcja)] text-[var(--papier)]">
      <div className="border-b border-[var(--obramowanie-ciemne)] px-5 py-5">
        <p className="font-serif text-xl leading-tight text-[var(--papier)]">Dominik Kisiel</p>
        <p className="mt-1.5 font-mono text-[0.8rem] font-bold uppercase tracking-[0.14em] text-[var(--ceglany)]">
          Studio CMS
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {renderGroup("Treść", contentItems)}
        {renderGroup("Komunikacja", commItems)}
      </nav>

      <div className="space-y-2 border-t border-[var(--obramowanie-ciemne)] p-4">
        <PwaInstallButton />
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[var(--tekst-ciemne-muted)] transition hover:text-[var(--ceglany)]"
        >
          <ExternalLink className="h-4 w-4" />
          Podgląd strony
        </Link>
        <p className="px-3 text-xs text-[var(--tekst-ciemne-muted)]">
          Status:{" "}
          <span className="font-mono text-[0.7rem] uppercase text-[var(--ceglany)]">
            {authMode === "demo" ? "Demo lokalny" : "Supabase"}
          </span>
        </p>
        <button
          type="button"
          onClick={handleLogout}
          className="focus-ring flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-[var(--papier)] transition hover:bg-[rgba(250,243,229,0.08)]"
        >
          <LogOut className="h-4 w-4" />
          Wyloguj
        </button>
      </div>
    </aside>
  );
}
