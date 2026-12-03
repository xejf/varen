"use client";

import { AnimatePresence, m } from "motion/react";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { ArrowIcon, SearchIcon } from "@/components/ui/Icons";
import { EASE } from "@/components/motion/ease";
import { useI18n } from "@/lib/i18n/provider";
import { familyIds, products, type FamilyId } from "@/lib/data/products";
import { searchProducts } from "@/lib/search";
import { bundles } from "@/lib/data/bundles";
import { Money } from "@/components/ui/Price";
import { fmt } from "@/lib/i18n";

type Sort = "featured" | "price-asc" | "price-desc";

function Inner() {
  const { t, l } = useI18n();
  const params = useSearchParams();
  const initialFamily = params.get("family") as FamilyId | null;
  const [family, setFamily] = useState<FamilyId | "all">(initialFamily && familyIds.includes(initialFamily) ? initialFamily : "all");
  const [sort, setSort] = useState<Sort>("featured");
  const [q, setQ] = useState(params.get("q") ?? "");

  const list = useMemo(() => {
    let r = q.trim() ? searchProducts(q) : [...products];
    if (family !== "all") r = r.filter((p) => p.families.some((f) => f.id === family));
    if (sort === "price-asc") r.sort((a, b) => a.price.AED - b.price.AED || a.number.localeCompare(b.number));
    if (sort === "price-desc") r.sort((a, b) => b.price.AED - a.price.AED || a.number.localeCompare(b.number));
    return r;
  }, [family, sort, q]);

  const filtered = family !== "all" || q.trim() !== "";

  return (
    <div className="paper pb-28">
      <div className="container-x">
        {/* toolbar */}
        <div className="sticky top-[var(--header-h)] z-20 -mx-5 border-y border-espresso/10 bg-cream/95 px-5 py-3 md:-mx-10 md:px-10 xl:-mx-16 xl:px-16">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1" role="group" aria-label={t.shop.family}>
              {(["all", ...familyIds] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={family === f}
                  onClick={() => setFamily(f)}
                  className={`min-h-10 shrink-0 rounded-full px-4 text-sm transition-colors duration-300 ${family === f ? "bg-espresso text-cream" : "bg-espresso/[.04] hover:bg-espresso/10"}`}
                >
                  {f === "all" ? t.shop.all : t.families[f]}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <label className="flex min-h-10 flex-1 items-center gap-2 border-b border-espresso/20 lg:w-56 lg:flex-none">
                <SearchIcon className="size-4 opacity-60" />
                <span className="sr-only">{t.shop.search}</span>
                <input
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t.search.placeholder}
                  className="w-full bg-transparent text-sm placeholder:text-taupe focus:outline-none"
                />
              </label>
              <label className="flex items-center gap-2 text-sm">
                <span className="eyebrow hidden text-taupe sm:inline">{t.shop.sort}</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="min-h-10 cursor-pointer bg-transparent pe-1 text-sm focus:outline-none"
                >
                  <option value="featured">{t.shop.featured}</option>
                  <option value="price-asc">{t.shop.priceLow}</option>
                  <option value="price-desc">{t.shop.priceHigh}</option>
                </select>
              </label>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between text-sm text-stone" aria-live="polite">
          <span>{fmt(t.shop.results, { n: list.length })}</span>
          {filtered && (
            <button type="button" onClick={() => { setFamily("all"); setQ(""); }} className="underline underline-offset-4">
              {t.shop.clear}
            </button>
          )}
        </div>

        <m.ul layout className="mt-8 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <m.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease: EASE.out }}
              >
                <ProductCard product={p} />
              </m.li>
            ))}
          </AnimatePresence>
        </m.ul>
        {list.length === 0 && <p className="py-24 text-center text-stone">{t.shop.none}</p>}

        {/* sets */}
        <section aria-labelledby="sets-title" className="mt-28 border-t border-espresso/10 pt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="sets-title" className="font-display text-4xl">{t.shop.sets}</h2>
              <p className="mt-3 text-stone">{t.shop.setsIntro}</p>
            </div>
            <LocaleLink href="/bundles" className="eyebrow link-line inline-flex items-center gap-3">
              {t.bundles.build} <ArrowIcon className="size-4" />
            </LocaleLink>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-px bg-espresso/10 md:grid-cols-3">
            {bundles.map((b) => (
              <li key={b.id} className="bg-cream">
                <LocaleLink href={`/bundles?set=${b.id}`} className="group block p-8 transition-colors duration-500 hover:bg-linen">
                  <p className="font-display text-2xl">{l(b.name)}</p>
                  <p className="mt-2 text-sm text-stone">{l(b.description)}</p>
                  <div className="mt-8 flex items-center justify-between">
                    <Money amount={b.price.AED} className="eyebrow text-bronze" />
                    <ArrowIcon className="size-4 opacity-40 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100 rtl:group-hover:-translate-x-1" />
                  </div>
                </LocaleLink>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export function ShopView() {
  return (
    <Suspense fallback={<div className="paper min-h-screen" />}>
      <Inner />
    </Suspense>
  );
}
