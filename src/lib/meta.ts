import type { Metadata } from "next";
import { isLocale } from "@/lib/i18n/config";

/** Page metadata with canonical + hreflang alternates. */
export async function pageMeta(params: Promise<{ locale: string }>, path: string, title: string | ((l: "en" | "ar") => string), description?: (l: "en" | "ar") => string): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const ttl = typeof title === "function" ? title(locale) : title;
  return {
    title: ttl,
    description: description?.(locale),
    alternates: { canonical: `/${locale}${path}`, languages: { en: `/en${path}`, ar: `/ar${path}`, "x-default": `/en${path}` } },
    openGraph: { title: ttl, description: description?.(locale) },
  };
}
