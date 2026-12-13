"use client";

import { usePathname } from "next/navigation";
import { AdminLanguageProvider } from "./AdminLanguageProvider";
import { AdminSaveProvider } from "./AdminSaveContext";
import { AdminShell } from "./AdminShell";

export function AdminRoot({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/admin/logowanie";

  if (isLogin) {
    return (
      <div className="min-h-screen bg-papier text-czarny flex items-center justify-center p-4">
        {children}
      </div>
    );
  }

  return (
    <AdminLanguageProvider>
      <AdminSaveProvider>
        <AdminShell>{children}</AdminShell>
      </AdminSaveProvider>
    </AdminLanguageProvider>
  );
}