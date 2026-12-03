"use client";

import { Wordmark } from "@/components/brand/Wordmark";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { useI18n } from "@/lib/i18n/provider";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <section className="velvet flex min-h-[80svh] flex-col items-center justify-center px-6 pt-[var(--header-h)] text-center text-cream">
      <Wordmark className="h-5 w-auto text-sand" />
      <p className="font-display mt-10 text-5xl">404</p>
      <p className="mt-4 text-cream/65">{t.common.notFound}</p>
      <LocaleLink href="/" className="btn btn-solid-light mt-10">
        {t.common.backHome}
      </LocaleLink>
    </section>
  );
}
