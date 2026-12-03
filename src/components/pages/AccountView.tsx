"use client";

import { useState } from "react";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { ArrowIcon } from "@/components/ui/Icons";
import { useI18n } from "@/lib/i18n/provider";

/**
 * Customer account shell. Sign-in is delegated to Shopify Customer Accounts
 * (passwordless, hosted) once connected — VAREN never handles passwords.
 */
export function AccountView({ accountsEnabled, loginUrl }: { accountsEnabled: boolean; loginUrl: string | null }) {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 className="font-display text-3xl">{t.account.signIn}</h2>
        {accountsEnabled && loginUrl ? (
          <a href={loginUrl} className="btn btn-solid-dark mt-8">
            {t.account.continue} <ArrowIcon className="size-4" />
          </a>
        ) : (
          <form
            className="mt-8"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <label htmlFor="acc-email" className="eyebrow text-taupe">
              {t.account.email}
            </label>
            <input
              id="acc-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-3 min-h-12 w-full border-b border-espresso/30 bg-transparent text-lg focus:border-espresso focus:outline-none"
            />
            <button type="submit" className="btn btn-solid-dark mt-8 w-full sm:w-auto">
              {t.account.continue}
            </button>
            <p role="status" className={`mt-6 border-s-2 border-sand/60 ps-4 text-sm leading-relaxed text-stone ${submitted ? "" : "sr-only"}`}>
              {t.account.notConfigured}
            </p>
          </form>
        )}
      </div>
      <div className="space-y-px bg-espresso/10 lg:col-span-6 lg:col-start-7">
        {[
          { title: t.account.orders, body: t.account.noOrders, href: "/track", cta: t.account.track },
          { title: t.nav.wishlist, body: t.wishlist.intro, href: "/wishlist", cta: t.account.wishlist },
        ].map((c) => (
          <div key={c.title} className="bg-cream p-8">
            <p className="font-display text-2xl">{c.title}</p>
            <p className="mt-2 text-sm text-stone">{c.body}</p>
            <LocaleLink href={c.href} className="eyebrow link-line mt-6 inline-flex items-center gap-3">
              {c.cta} <ArrowIcon className="size-4" />
            </LocaleLink>
          </div>
        ))}
      </div>
    </div>
  );
}
