import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/cms/env";

export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/cms"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
