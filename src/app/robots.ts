import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/config/store";

export default function robots(): MetadataRoute.Robots {
  // Preview deployments should not be indexed: set NEXT_PUBLIC_ALLOW_INDEXING=true at launch.
  const allow = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
  return {
    rules: allow
      ? [{ userAgent: "*", allow: "/", disallow: ["/api/", "/*/checkout", "/*/account", "/*/search"] }]
      : [{ userAgent: "*", disallow: "/" }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
