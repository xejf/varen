import { createElement } from "react";
import { siteUrl } from "@/lib/config/store";
import type { Product } from "@/lib/data/products";
import type { Locale } from "@/lib/i18n/config";

export function JsonLd({ data }: { data: object | null }) {
  if (!data) return null;
  return createElement("script", {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, "\\u003c") },
  });
}

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "VAREN",
  url: siteUrl,
  slogan: "Fragrance Beyond the Bottle.",
});

/**
 * Product structured data is emitted ONLY for products whose status is
 * "available" — i.e. when price, availability and identity are factual.
 * Concept products return null.
 */
export function productLd(p: Product, locale: Locale) {
  if (p.status !== "available") return null;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name[locale],
    description: p.description[locale],
    brand: { "@type": "Brand", name: "VAREN" },
    sku: p.variants[0].id,
    url: `${siteUrl}/${locale}/product/${p.slug}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "AED",
      price: p.price.AED,
      availability: "https://schema.org/InStock",
      url: `${siteUrl}/${locale}/product/${p.slug}`,
    },
  };
}
