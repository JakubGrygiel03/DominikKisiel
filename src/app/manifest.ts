import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dominik Kisiel",
    short_name: "Kisiel",
    description: "Oficjalna strona i Studio CMS Dominika Kisiela",
    start_url: "/",
    display: "standalone",
    background_color: "#F4EFE8",
    theme_color: "#9C644E",
    lang: "pl",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
