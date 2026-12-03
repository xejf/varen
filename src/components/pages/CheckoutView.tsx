"use client";

import { useState } from "react";
import { Jar } from "@/components/art/Jar";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { Money } from "@/components/ui/Price";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { useI18n } from "@/lib/i18n/provider";
import { cartTotals, linePrice, useCart } from "@/lib/state/cart";
import { getProductById } from "@/lib/data/products";
import { getBundle } from "@/lib/data/bundles";
import { checkoutEnabled } from "@/lib/config/store";
import { whatsappHref } from "@/lib/whatsapp";
import { track } from "@/components/analytics/Analytics";

export function CheckoutView() {
  const { t, l, locale } = useI18n();
  const lines = useCart((s) => s.lines);
  const { subtotal } = cartTotals(lines);
  const [state, setState] = useState<"idle" | "loading" | "not_configured" | "error">("idle");
  const wa = whatsappHref(locale);

  async function begin() {
    setState("loading");
    track("begin_checkout", { value: subtotal, currency: "AED" });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines, locale }),
      });
      const data = (await res.json()) as { status: string; url?: string };
      if (data.status === "redirect" && data.url) {
        window.location.href = data.url;
        return;
      }
      setState(data.status === "not_configured" ? "not_configured" : "error");
    } catch {
      setState("error");
    }
  }

  if (!lines.length) {
    return (
      <div className="py-16 text-center">
        <p className="font-display text-3xl text-obsidian/70">{t.checkout.empty}</p>
        <LocaleLink href="/collection" className="btn btn-solid-dark mt-10">
          {t.cart.emptyCta}
        </LocaleLink>
      </div>
    );
  }

  const notConnected = !checkoutEnabled || state === "not_configured";

  return (
    <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
      <section aria-labelledby="summary-title" className="lg:col-span-6">
        <h2 id="summary-title" className="eyebrow text-stone">{t.checkout.summary}</h2>
        <ul className="mt-6 divide-y divide-obsidian/10 border-y border-obsidian/10">
          {lines.map((line) => {
            const name = line.kind === "product" ? l(getProductById(line.productId)!.name) : l(getBundle(line.bundleId)!.name);
            const pk = line.kind === "product" ? getProductById(line.productId)!.packaging : getProductById(line.items[0])!.packaging;
            return (
              <li key={line.key} className="flex items-center gap-5 py-5">
                <span className="grid size-16 shrink-0 place-items-center bg-espresso">
                  <Jar packaging={pk} label="" className="w-[84%]" />
                </span>
                <span className="flex-1">
                  <span className="font-display block text-lg">{name}</span>
                  {line.kind === "bundle" && (
                    <span className="block text-xs text-ash">{line.items.map((i) => l(getProductById(i)!.name)).join(" · ")}</span>
                  )}
                  <span className="block text-xs text-ash">× {line.qty}</span>
                </span>
                <Money amount={linePrice(line) * line.qty} className="text-sm" />
              </li>
            );
          })}
        </ul>
        <div className="mt-6 flex items-baseline justify-between">
          <span className="eyebrow">{t.cart.subtotal}</span>
          <Money amount={subtotal} className="font-display text-3xl" />
        </div>
        <p className="mt-2 text-xs text-ash">{t.cart.shippingNote}</p>
      </section>

      <section className="lg:col-span-5 lg:col-start-8">
        {notConnected ? (
          <div role="status" className="border border-obsidian/15 bg-ivory-deep/60 p-8">
            <p className="eyebrow text-bronze-deep">{t.common.pending}</p>
            <h2 className="font-display mt-4 text-3xl">{t.checkout.notConnectedTitle}</h2>
            <p className="mt-4 text-sm leading-relaxed text-obsidian/75">{t.checkout.notConnectedBody}</p>
            <p className="mt-4 text-xs leading-relaxed text-ash">{t.checkout.payments}</p>
            <div className="mt-8 flex flex-col gap-3">
              <LocaleLink href="/collection" className="btn btn-solid-dark">
                {t.checkout.back}
              </LocaleLink>
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
                  <WhatsAppIcon className="size-4" /> {t.checkout.whatsapp}
                </a>
              ) : (
                <p className="text-center text-xs text-ash">{t.common.whatsappPending}</p>
              )}
            </div>
          </div>
        ) : (
          <div className="border border-obsidian/15 p-8">
            <button type="button" onClick={begin} disabled={state === "loading"} className="btn btn-solid-dark w-full">
              {state === "loading" ? t.checkout.redirecting : t.checkout.continue}
            </button>
            {state === "error" && <p role="alert" className="mt-4 text-sm text-[#8a2a1a]">{t.checkout.failed}</p>}
            <p className="mt-4 text-xs leading-relaxed text-ash">{t.checkout.payments}</p>
          </div>
        )}
      </section>
    </div>
  );
}
