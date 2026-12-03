"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useI18n } from "@/lib/i18n/provider";
import { switchLocalePath } from "@/lib/i18n/config";

function Inner({ className }: { className?: string }) {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const search = useSearchParams();
  const to = locale === "en" ? "ar" : "en";
  const qs = search.toString();
  return (
    <Link
      href={`${switchLocalePath(pathname, to)}${qs ? `?${qs}` : ""}`}
      hrefLang={to}
      lang={to}
      aria-label={t.nav.languageLabel}
      onClick={() => {
        document.cookie = `NEXT_LOCALE=${to}; path=/; max-age=31536000; samesite=lax`;
      }}
      className={className}
    >
      <span className={to === "ar" ? "font-[family-name:var(--font-body-ar)] text-[0.95rem] tracking-normal normal-case" : ""}>
        {t.nav.language}
      </span>
    </Link>
  );
}

export function LanguageSwitch({ className }: { className?: string }) {
  return (
    <Suspense fallback={<span className={className} />}>
      <Inner className={className} />
    </Suspense>
  );
}
