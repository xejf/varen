"use client";

import { AnimatePresence, LayoutGroup, m } from "motion/react";
import { useState } from "react";
import { Jar } from "@/components/art/Jar";
import { Money } from "@/components/ui/Price";
import { CloseIcon, PlusIcon } from "@/components/ui/Icons";
import { EASE } from "@/components/motion/ease";
import { useI18n } from "@/lib/i18n/provider";
import { bundles, type Bundle } from "@/lib/data/bundles";
import { getProductById, products } from "@/lib/data/products";
import { cart } from "@/lib/state/cart";
import { formatMoney } from "@/lib/currency";
import { fmt } from "@/lib/i18n";

/**
 * Bundle builder. Customers choose fragrances for the Duo and Trio (repeats
 * allowed), the Complete Collection is pre-filled. The set is added to the bag
 * as a single line carrying its selection, which maps to a Shopify bundle
 * product + line-item attributes at checkout.
 */
export function BundleBuilder({ tone = "dark", initial = "signature-trio" }: { tone?: "dark" | "light"; initial?: string }) {
  const { t, l, locale } = useI18n();
  const [bundleId, setBundleId] = useState(initial);
  const bundle = bundles.find((b) => b.id === bundleId) as Bundle;
  const [picks, setPicks] = useState<Record<string, string[]>>({});
  const selection = bundle.fixed ? products.map((p) => p.id) : (picks[bundle.id] ?? []);
  const remaining = bundle.slots - selection.length;
  const full = remaining <= 0;

  const individual = selection.reduce((s, id) => s + (getProductById(id)?.price.AED ?? 0), 0);

  const add = (id: string) => {
    if (bundle.fixed || full) return;
    setPicks((p) => ({ ...p, [bundle.id]: [...(p[bundle.id] ?? []), id] }));
  };
  const removeAt = (i: number) => {
    if (bundle.fixed) return;
    setPicks((p) => ({ ...p, [bundle.id]: (p[bundle.id] ?? []).filter((_, j) => j !== i) }));
  };

  const dark = tone === "dark";
  const line = dark ? "border-ivory/15" : "border-obsidian/15";
  const muted = dark ? "text-ivory/60" : "text-ash";

  return (
    <div>
      {/* bundle selector */}
      <LayoutGroup id={`bundles-${tone}`}>
        <div role="radiogroup" aria-label={t.bundles.eyebrow} className={`grid gap-px border ${line} sm:grid-cols-3 ${dark ? "bg-ivory/15" : "bg-obsidian/15"}`}>
          {bundles.map((b) => {
            const active = b.id === bundleId;
            return (
              <button
                key={b.id}
                role="radio"
                aria-checked={active}
                onClick={() => setBundleId(b.id)}
                className={`relative px-6 py-6 text-start transition-colors duration-500 ${dark ? "bg-obsidian" : "bg-ivory"}`}
              >
                {active && (
                  <m.span
                    layoutId={`bundle-active-${tone}`}
                    className={`absolute inset-0 ${dark ? "bg-espresso" : "bg-ivory-deep"}`}
                    transition={{ type: "spring", stiffness: 320, damping: 34 }}
                  />
                )}
                {active && <m.span layoutId={`bundle-rule-${tone}`} className="absolute inset-x-0 top-0 h-px bg-bronze" />}
                <span className="relative block">
                  <span className="font-display block text-2xl">{l(b.name)}</span>
                  <span className={`mt-2 block text-sm ${muted}`}>{l(b.description)}</span>
                  <Money amount={b.price.AED} className="eyebrow mt-4 block text-bronze" />
                </span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* picker */}
        <div className="lg:col-span-7">
          <div className="flex items-baseline justify-between">
            <h3 className="eyebrow">{bundle.fixed ? t.bundles.included : t.bundles.choose}</h3>
            {!bundle.fixed && (
              <span className={`text-sm ${muted}`} aria-live="polite">
                {fmt(t.bundles.selected, { n: selection.length, t: bundle.slots })}
              </span>
            )}
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
            {products.map((p) => {
              const count = selection.filter((x) => x === p.id).length;
              const disabled = bundle.fixed || full;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => add(p.id)}
                    disabled={disabled}
                    aria-label={fmt(t.bundles.addOne, { name: l(p.name) })}
                    className={`group relative block w-full border text-start transition-all duration-500 ${count ? "border-bronze" : line} ${disabled && !count ? "opacity-50" : ""} ${disabled ? "cursor-default" : "hover:border-bronze/70"}`}
                  >
                    <span className="block aspect-square" style={{ background: `radial-gradient(80% 70% at 50% 40%, ${p.packaging.body}, #0e0c0b)` }}>
                      <Jar packaging={p.packaging} label={p.latinName} className="mx-auto w-[78%] pt-[6%] transition-transform duration-700 group-hover:-translate-y-1" />
                    </span>
                    <span className="block p-3">
                      <span className={`eyebrow block ${muted}`}>N° {p.number}</span>
                      <span className="font-display mt-1 block text-base leading-tight">{l(p.name)}</span>
                    </span>
                    {!disabled && (
                      <span className="absolute end-2 top-2 grid size-7 place-items-center rounded-full bg-ivory text-obsidian opacity-0 transition-opacity group-hover:opacity-100">
                        <PlusIcon className="size-3.5" />
                      </span>
                    )}
                    <AnimatePresence>
                      {count > 0 && !bundle.fixed && (
                        <m.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          className="absolute start-2 top-2 grid size-7 place-items-center rounded-full bg-bronze text-xs text-obsidian"
                        >
                          ×{count}
                        </m.span>
                      )}
                    </AnimatePresence>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* your set */}
        <div className="lg:col-span-5">
          <div className={`border ${line} p-6 md:p-8`}>
            <div className="flex items-baseline justify-between">
              <p className="font-display text-2xl">{l(bundle.name)}</p>
              {!bundle.fixed && selection.length > 0 && (
                <button type="button" onClick={() => setPicks((p) => ({ ...p, [bundle.id]: [] }))} className={`text-xs underline underline-offset-4 ${muted}`}>
                  {t.bundles.reset}
                </button>
              )}
            </div>
            <ol className="mt-6 space-y-2">
              {Array.from({ length: bundle.slots }).map((_, i) => {
                const id = selection[i];
                const p = id ? getProductById(id) : null;
                return (
                  <li key={i} className={`flex min-h-14 items-center gap-4 border-b ${line} pb-2`}>
                    <span className={`eyebrow w-6 ${muted}`}>{String(i + 1).padStart(2, "0")}</span>
                    <AnimatePresence mode="wait" initial={false}>
                      {p ? (
                        <m.span
                          key={p.id + i}
                          initial={{ opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -12 }}
                          transition={{ duration: 0.4, ease: EASE.out }}
                          className="flex flex-1 items-center gap-3"
                        >
                          <span className="size-10 shrink-0" style={{ background: p.packaging.body }}>
                            <Jar packaging={p.packaging} label={p.latinName} className="w-full" />
                          </span>
                          <span className="flex-1 text-sm">{l(p.name)}</span>
                          {!bundle.fixed && (
                            <button
                              type="button"
                              onClick={() => removeAt(i)}
                              aria-label={fmt(t.bundles.remove, { name: l(p.name) })}
                              className="grid size-9 place-items-center opacity-60 hover:opacity-100"
                            >
                              <CloseIcon className="size-4" />
                            </button>
                          )}
                        </m.span>
                      ) : (
                        <m.span key={"empty" + i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`flex-1 text-sm italic ${muted}`}>
                          {t.bundles.slot}
                        </m.span>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ol>

            <div className="mt-8 flex items-end justify-between">
              <div>
                <Money amount={bundle.price.AED} className="font-display text-3xl" />
                {full && individual > bundle.price.AED && (
                  <p className={`mt-1 text-xs ${muted}`}>{fmt(t.bundles.individual, { price: formatMoney(individual, locale) })}</p>
                )}
              </div>
            </div>
            <button
              type="button"
              disabled={!full}
              onClick={() => {
                cart.addBundle(bundle.id, selection);
                if (!bundle.fixed) setPicks((p) => ({ ...p, [bundle.id]: [] }));
              }}
              className={`btn mt-6 w-full ${dark ? "btn-solid-light" : "btn-solid-dark"}`}
            >
              {full ? t.bundles.add : fmt(t.bundles.complete, { n: remaining })}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
