"use client";

import { AnimatePresence, m } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Jar } from "@/components/art/Jar";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { Price } from "@/components/ui/Price";
import { CloseIcon, SearchIcon, ArrowIcon } from "@/components/ui/Icons";
import { EASE } from "@/components/motion/ease";
import { useI18n } from "@/lib/i18n/provider";
import { ui, useUI } from "@/lib/state/ui";
import { searchProducts, searchSuggestions } from "@/lib/search";
import { fmt } from "@/lib/i18n";
import { allNotes } from "@/lib/data/products";
import { href } from "@/lib/i18n/config";

export function SearchOverlay() {
  const { t, l, locale } = useI18n();
  const open = useUI((s) => s.search);
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchProducts(q), [q]);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const id = window.setTimeout(() => inputRef.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && ui.closeSearch();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label={t.search.label}
          className="paper fixed inset-0 z-[80] overflow-y-auto text-obsidian"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE.apple }}
        >
          <div className="container-x pb-16">
            <div className="flex h-[var(--header-h)] items-center justify-end">
              <button type="button" onClick={ui.closeSearch} aria-label={t.search.close} className="-me-2 grid size-11 place-items-center">
                <CloseIcon className="size-6" />
              </button>
            </div>
            <m.form
              role="search"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: EASE.out, delay: 0.05 }}
              className="mx-auto mt-6 max-w-4xl md:mt-16"
              onSubmit={(e) => {
                e.preventDefault();
                if (!q.trim()) return;
                ui.closeSearch();
                router.push(`${href(locale, "/search")}?q=${encodeURIComponent(q.trim())}`);
              }}
            >
              <label htmlFor="site-search" className="eyebrow text-stone">
                {t.search.label}
              </label>
              <div className="mt-5 flex items-center gap-4 border-b border-obsidian/30 pb-4 focus-within:border-obsidian">
                <SearchIcon className="size-7 shrink-0 opacity-60" />
                <input
                  ref={inputRef}
                  id="site-search"
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t.search.placeholder}
                  autoComplete="off"
                  className="font-display w-full bg-transparent text-3xl placeholder:text-stone/70 focus:outline-none md:text-5xl"
                />
              </div>

              {!q && (
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <span className="eyebrow me-2 text-stone">{t.search.suggestions}</span>
                  {searchSuggestions[locale].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setQ(s)}
                      className="min-h-10 border border-obsidian/15 px-4 text-sm transition-colors hover:border-obsidian"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </m.form>

            <div className="mx-auto mt-12 max-w-4xl" aria-live="polite">
              {q && results.length === 0 && <p className="text-ash">{fmt(t.search.none, { q })}</p>}
              <ul className="divide-y divide-obsidian/10">
                {results.map((p, i) => (
                  <m.li
                    key={p.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE.out, delay: i * 0.04 }}
                  >
                    <LocaleLink href={`/product/${p.slug}`} onClick={ui.closeSearch} className="group flex items-center gap-6 py-5">
                      <span className="grid size-20 shrink-0 place-items-center bg-espresso">
                        <Jar packaging={p.packaging} label={p.latinName} className="w-[84%]" />
                      </span>
                      <span className="flex-1">
                        <span className="eyebrow block text-stone">
                          N° {p.number} · {l(p.familyLabel)}
                        </span>
                        <span className="font-display mt-2 block text-2xl md:text-3xl">{l(p.name)}</span>
                        <span className="mt-1 block text-sm text-ash">{allNotes(p).map((n) => l(n.name)).join(" · ")}</span>
                      </span>
                      <Price price={p.price} className="hidden text-sm sm:block" />
                      <ArrowIcon className="size-5 opacity-40 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100 rtl:group-hover:-translate-x-1" />
                    </LocaleLink>
                  </m.li>
                ))}
              </ul>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
