import type { MetadataRoute } from "next";

/** Lets VAREN be added to the home screen and open full-screen, like an app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VAREN — Fragrance Beyond the Bottle",
    short_name: "VAREN",
    description: "Fragrance body creams for men. UAE & GCC.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f4efe7",
    theme_color: "#f4efe7",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
