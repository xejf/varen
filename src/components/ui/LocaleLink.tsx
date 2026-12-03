"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useI18n } from "@/lib/i18n/provider";
import { href as localize } from "@/lib/i18n/config";

/** next/link that automatically prefixes the active locale. */
export function LocaleLink({ href, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const { locale } = useI18n();
  const target = href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:") ? href : localize(locale, href);
  return <Link href={target} {...rest} />;
}
