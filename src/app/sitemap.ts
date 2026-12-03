import type { MetadataRoute } from "next";
import { products } from "@/lib/data/products";
import { locales } from "@/lib/i18n/config";
import { siteUrl } from "@/lib/config/store";
import { CARE_TOPICS } from "@/lib/config/care";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/shop", "/collection", "/bundles", "/scent-finder", "/story", "/track", ...CARE_TOPICS.map((t) => `/care/${t}`), ...products.map((p) => `/product/${p.slug}`)];
  return paths.flatMap((path) =>
    locales.map((l) => ({
      url: `${siteUrl}/${l}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : path.startsWith("/product") ? 0.8 : 0.6,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${siteUrl}/${x}${path}`])) },
    })),
  );
}
