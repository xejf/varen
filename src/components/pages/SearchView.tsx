"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { SearchIcon } from "@/components/ui/Icons";
import { useI18n } from "@/lib/i18n/provider";
import { searchProducts, searchSuggestions } from "@/lib/search";
import { fmt } from "@/lib/i18n";

function Inner() {
  const { t, locale } = useI18n();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const results = searchProducts(q);

  return (
    <>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="flex items-center gap-4 border-b border-espresso/30 pb-3 focus-within:border-espresso">
        <SearchIcon className="size-6 opacity-60" />
        <label htmlFor="q" className="sr-only">{t.search.label}</label>
        <input id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search.placeholder} className="font-display w-full bg-transparent text-3xl placeholder:text-taupe/70 focus:outline-none md:text-4xl" />
      </form>
      <div className="mt-6 flex flex-wrap gap-2">
        {searchSuggestions[locale].map((s) => (
          <button key={s} type="button" onClick={() => setQ(s)} className="min-h-10 border border-espresso/15 px-4 text-sm hover:border-espresso">
            {s}
          </button>
        ))}
      </div>
      <div className="mt-12" aria-live="polite">
        {q && !results.length && <p className="text-stone">{fmt(t.search.none, { q })}</p>}
        <ul className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function SearchView() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
