import type { Metadata } from "next";
import { PrivacyPage } from "@/components/site/PrivacyPage";

export const metadata: Metadata = {
  title: "Polityka prywatności",
};

export default function PolitykaPrywatnosciPage() {
  return <PrivacyPage />;
}