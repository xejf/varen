"use client";

import { AnimatePresence, m } from "motion/react";
import { useState } from "react";
import { ProductStage } from "@/components/art/ProductStage";
import { NoteSwatch } from "@/components/product/NoteSwatch";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { Price } from "@/components/ui/Price";
import { BagIcon, HeartIcon } from "@/components/ui/Icons";
import { useI18n } from "@/lib/i18n/provider";
import { cart } from "@/lib/state/cart";
import { useWishlist, wishlist } from "@/lib/state/wishlist";
import type { Product } from "@/lib/data/products";
import { track } from "@/components/analytics/Analytics";
import { fmt } from "@/lib/i18n";

/**
 * Collection card: photograph on top, then name, family, a short line, three
 * key notes as ingredient tiles, and a full-width add-to-bag bar with price.
 * `aspect`, `tone` and `sizes` are accepted for older call sites.
 */
export function ProductCard({
  product: p,
  aspect = "aspect-[16/10]",
}: {
  product: Product;
  aspect?: string;
  tone?: "light" | "dark";
  sizes?: "lg" | "md";
}) {
  const { t, l } = useI18n();
  const saved = useWishlist((s) => s.ids.includes(p.id));
  const [added, setAdded] = useState(false);
  const name = l(p.name);
  const keyNotes = [p.notes.top[0], p.notes.heart[0], p.notes.base[0]].filter(Boolean);

  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(.16,1,.3,1)] [@media(hover:hover)]:hover:-translate-y-1.5 [@media(hover:hover)]:hover:shadow-[0_30px_60px_-28px_rgba(46,33,27,.35)]">
      <div className={`relative overflow-hidden ${aspect}`}>
        <LocaleLink href={`/product/${p.slug}`} aria-label={fmt(t.product.view, { name })} className="absolute inset-0 block">
          <div className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]">
            <ProductStage product={p} rounded={false} className="size-full" />
          </div>
        </LocaleLink>
        <button
          type="button"
          onClick={() => wishlist.toggle(p.id)}
          aria-pressed={saved}
          aria-label={saved ? t.product.wishlistRemove : t.product.wishlistAdd}
          className="absolute end-3 top-3 grid size-10 place-items-center rounded-full bg-cream/80 text-espresso backdrop-blur transition-colors hover:bg-cream"
        >
          <HeartIcon filled={saved} className={`size-[18px] ${saved ? "text-bronze" : ""}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 pt-5 sm:px-7">
        <h3 className="font-display text-[1.9rem] leading-tight font-medium">
          <LocaleLink href={`/product/${p.slug}`} className="hover:opacity-80">
            {name}
          </LocaleLink>
        </h3>
        <p className="eyebrow mt-2 leading-relaxed text-stone">{l(p.inspiration)}</p>
        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-espresso/80">{l(p.description)}</p>

        <div className="mt-5 flex items-start gap-4 border-t border-espresso/10 pt-4">
          <span className="pt-4 text-xs text-stone">{t.collection.notes}</span>
          <div className="ms-auto flex gap-3">
            {keyNotes.map((n) => (
              <NoteSwatch key={n.id} id={n.id} label={l(n.name)} />
            ))}
          </div>
        </div>

        <div className="min-h-6 flex-1" />
        <button
          type="button"
          onClick={() => {
            cart.addProduct(p.id, 1, { open: false });
            track("add_to_cart", { item_id: p.id, value: p.price.AED, currency: "AED" });
            setAdded(true);
            window.setTimeout(() => setAdded(false), 1800);
          }}
          aria-label={`${t.product.addToBag} — ${name}`}
          className="btn btn-solid-dark w-full justify-between px-6 shadow-[0_8px_20px_-8px_rgba(46,33,27,.5)]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.span
              key={added ? "added" : "add"}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="inline-flex items-center gap-2.5"
            >
              <BagIcon className="size-[18px]" />
              {added ? t.collection.added : t.product.addToBag}
            </m.span>
          </AnimatePresence>
          <span className="flex items-center gap-4">
            <span aria-hidden className="h-5 w-px bg-cream/25" />
            <Price price={p.price} />
          </span>
        </button>
      </div>
    </article>
  );
}
