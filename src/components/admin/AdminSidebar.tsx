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
      ? "bg-powierzchnia-ciepla text-czerwony border-[var(--obramowanie)]"
      : "text-czarny hover:bg-powierzchnia-ciepla/80 border-transparent";
  }

  function renderGroup(title: string, items: NavItem[]) {
    return (
      <div className="mb-6">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-tekst-pomocniczy px-3 mb-2">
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
                  <Icon className="h-4 w-4 shrink-0 opacity-80" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && item.badge > 0 ? (
                    <span className="min-w-[1.25rem] rounded-full bg-czerwony px-1.5 py-0.5 text-center text-[10px] font-mono text-white">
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
    <aside className="flex h-full w-[260px] shrink-0 flex-col border-r border-[var(--obramowanie)] bg-bialy">
      <div className="border-b border-[var(--obramowanie)] px-5 py-5">
        <p className="font-serif text-xl leading-tight text-czarny">Dominik Kisiel</p>
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-tekst-pomocniczy mt-1">
          Studio CMS
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {renderGroup("Treść", contentItems)}
        {renderGroup("Komunikacja", commItems)}
      </nav>

      <div className="border-t border-[var(--obramowanie)] p-4 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-tekst-pomocniczy hover:text-czerwony transition"
        >
          <ExternalLink className="h-4 w-4" />
          Podgląd strony
        </Link>
        <p className="px-3 text-xs text-tekst-pomocniczy">
          Status:{" "}
          <span className="font-mono text-[0.65rem] uppercase">
            {authMode === "demo" ? "Demo lokalny" : "Supabase"}
          </span>
        </p>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-czarny hover:bg-powierzchnia-ciepla transition focus-ring"
        >
          <LogOut className="h-4 w-4" />
          Wyloguj
        </button>
      </div>
    </aside>
  );
}