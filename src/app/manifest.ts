import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LISAN — Learn to translate",
    short_name: "LISAN",
    description: "Arabic–English translation practice, vocabulary and techniques.",
    id: "/",
    // The proxy sends /dashboard to the learner's language.
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#F7F5EF",
    theme_color: "#14243A",
    lang: "en",
    dir: "ltr",
    categories: ["education"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Translation Lab", url: "/lab", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Review words", url: "/vocabulary/review", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
