import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist, Space_Mono } from "next/font/google";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Dominik Kisiel — Pianista · Improwizator · Gdańsk",
    template: "%s | Dominik Kisiel",
  },
  description:
    "Oficjalna strona Dominika Kisiela — pianisty jazzowego, improwizatora i wykładowcy Akademii Muzycznej w Gdańsku.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kisieldominik.pl"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Dominik Kisiel — Pianist · Improviser",
    description:
      "Koncerty, dyskografia, EPK i booking — Dominik Kisiel, Gdańsk.",
    url: "https://kisieldominik.pl",
    locale: "pl_PL",
    alternateLocale: "en_GB",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF3E5" },
    { media: "(prefers-color-scheme: dark)", color: "#181510" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${cormorant.variable} ${geistSans.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <LanguageProvider>
          <div className="site-frame flex min-h-full flex-col">{children}</div>
        </LanguageProvider>
      </body>
    </html>
  );
}