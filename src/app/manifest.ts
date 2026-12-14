import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dominik Kisiel",
    short_name: "Kisiel",
    description: "Oficjalna strona i Studio CMS Dominika Kisiela",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF3E5",
    theme_color: "#604528",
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
