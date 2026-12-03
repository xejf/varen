"use client";

import { AnimatePresence, LayoutGroup, m } from "motion/react";
import { useState } from "react";
import { ProductStage } from "@/components/art/ProductStage";
import { Reveal, RevealLines } from "@/components/motion/Reveal";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { Price } from "@/components/ui/Price";
import { ArrowIcon } from "@/components/ui/Icons";
import { EASE } from "@/components/motion/ease";
import { useI18n } from "@/lib/i18n/provider";
import { allNotes, familyDescriptions, familyIds, productsByFamily, type FamilyId } from "@/lib/data/products";
import { cart } from "@/lib/state/cart";

export function Discovery() {
  const { t, l } = useI18n();
  const [family, setFamily] = useState<FamilyId>("woody");
  const recs = productsByFamily(family);
  const [first, ...rest] = recs;

  return (
    <section aria-labelledby="discovery-title" className="paper py-24 md:py-40">
      <div className="container-x">
        <div className="max-w-3xl">
          <Reveal>
            <p className="eyebrow text-bronze-deep">{t.discovery.eyebrow}</p>
          </Reveal>
          <RevealLines lines={[t.discovery.title]} className="font-display mt-6 text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02]" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-ash">{t.discovery.intro}</p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <LayoutGroup id="families">
            <div role="tablist" aria-label={t.discovery.eyebrow} className="no-scrollbar -mx-5 mt-14 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
              {familyIds.map((f) => {
                const active = f === family;
                return (
                  <button
                    key={f}
                    role="tab"
                    id={`tab-${f}`}
                    aria-selected={active}
                    aria-controls="family-panel"
                    onClick={() => setFamily(f)}
                    className={`relative min-h-12 shrink-0 px-6 text-sm transition-colors duration-500 ${active ? "text-ivory" : "text-obsidian hover:text-obsidian/70"}`}
                  >
                    {active && (
                      <m.span layoutId="fam-pill" className="absolute inset-0 bg-obsidian" transition={{ type: "spring", stiffness: 380, damping: 34 }} />
                    )}
                    <span className={`relative ${active ? "" : "border-b border-obsidian/20 pb-1"}`}>{t.families[f]}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </Reveal>

        <div id="family-panel" role="tabpanel" aria-labelledby={`tab-${family}`} className="mt-12" aria-live="polite">
          <AnimatePresence mode="wait">
            <m.div
              key={family}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6, ease: EASE.out }}
              className="grid grid-cols-1 gap-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-3">
                <p className="font-display text-3xl italic rtl:not-italic">{t.families[family]}</p>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-ash">{l(familyDescriptions[family])}</p>
              </div>

              {first && (
                <div className="lg:col-span-5">
                  <p className="eyebrow mb-4 text-bronze-deep">{t.discovery.primary}</p>
                  <LocaleLink href={`/product/${first.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <div className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]">
                        <ProductStage product={first} view="arch" className="size-full" />
                      </div>
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <div>
                        <p className="eyebrow text-stone">N° {first.number}</p>
                        <p className="font-display mt-2 text-3xl">{l(first.name)}</p>
                        <p className="mt-2 text-sm text-ash">{allNotes(first).map((n) => l(n.name)).join(" · ")}</p>
                      </div>
                      <Price price={first.price} className="text-sm" />
                    </div>
                  </LocaleLink>
                  <button type="button" onClick={() => cart.addProduct(first.id)} className="btn btn-solid-dark mt-6 w-full sm:w-auto">
                    {t.product.addToBag}
                  </button>
                </div>
              )}

              <div className="lg:col-span-4">
                {rest.length > 0 && <p className="eyebrow mb-4 text-stone">{t.discovery.matches}</p>}
                <ul className="divide-y divide-obsidian/10 border-y border-obsidian/10">
                  {rest.map((p) => (
                    <li key={p.id}>
                      <LocaleLink href={`/product/${p.slug}`} className="group flex items-center gap-5 py-4">
                        <span className="relative size-20 shrink-0 overflow-hidden">
                          <ProductStage product={p} className="size-full" />
                        </span>
                        <span className="flex-1">
                          <span className="eyebrow block text-stone">N° {p.number}</span>
                          <span className="font-display mt-1.5 block text-xl">{l(p.name)}</span>
                        </span>
                        <ArrowIcon className="size-4 opacity-40 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100 rtl:group-hover:-translate-x-1" />
                      </LocaleLink>
                    </li>
                  ))}
                </ul>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
