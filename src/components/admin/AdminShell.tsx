"use client";

import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { fetchCmsStore } from "@/lib/cms/cms-client";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopbar } from "./AdminTopbar";
import { PwaRegister } from "./PwaInstall";

export function emitCmsRefresh() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("dk-cms-refresh"));
  }
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/admin";
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const [authMode, setAuthMode] = useState<"demo" | "supabase">("demo");

  const loadMeta = useCallback(async () => {
    try {
      const store = await fetchCmsStore();
      setUnread(store.meta.unreadInquiries);
      setAuthMode(store.meta.authMode);
    } catch {
      /* ignore */
    }
  }, []);

  const [drawerForPath, setDrawerForPath] = useState(pathname);
  if (drawerForPath !== pathname) {
    setDrawerForPath(pathname);
    setDrawerOpen(false);
  }

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const store = await fetchCmsStore();
        if (!cancelled) {
          setUnread(store.meta.unreadInquiries);
          setAuthMode(store.meta.authMode);
        }
      } catch {
        /* ignore */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  useEffect(() => {
    function onRefresh() {
      void loadMeta();
    }
    window.addEventListener("dk-cms-refresh", onRefresh);
    return () => window.removeEventListener("dk-cms-refresh", onRefresh);
  }, [loadMeta]);

  return (
    <div className="flex min-h-screen bg-papier text-czarny">
      <PwaRegister />
      <div className="hidden md:flex">
        <AdminSidebar unreadInquiries={unread} authMode={authMode} />
      </div>

      {drawerOpen ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-czarny/40 md:hidden"
            aria-label="Zamknij menu"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-[var(--ciemna-sekcja)] shadow-xl md:hidden">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="focus-ring absolute right-2 top-3 rounded-lg p-2 text-[var(--tekst-ciemne-muted)] hover:text-[var(--papier)]"
              aria-label="Zamknij"
            >
              <X className="h-5 w-5" />
            </button>
            <AdminSidebar
              unreadInquiries={unread}
              authMode={authMode}
              onNavigate={() => setDrawerOpen(false)}
            />
          </aside>
        </>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopbar pathname={pathname} onOpenDrawer={() => setDrawerOpen(true)} />
        <main className="mx-auto w-full max-w-6xl flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}