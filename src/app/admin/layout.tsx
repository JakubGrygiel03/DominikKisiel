import type { Metadata } from "next";
import { AdminRoot } from "@/components/admin/AdminRoot";

export const metadata: Metadata = {
  title: "Studio CMS — Dominik Kisiel",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminRoot>{children}</AdminRoot>;
}