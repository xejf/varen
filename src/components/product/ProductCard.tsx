"use client";

import { AnimatePresence, m } from "motion/react";
import { useState } from "react";
import { ProductStage } from "@/components/art/ProductStage";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { Price } from "@/components/ui/Price";
import { HeartIcon, PlusIcon } from "@/components/ui/Icons";
import { useI18n } from "@/lib/i18n/provider";
import { cart } from "@/lib/state/cart";
import { useWishlist, wishlist } from "@/lib/state/wishlist";
import { allNotes, type Product } from "@/lib/data/products";
import { track } from "@/components/analytics/Analytics";
import { fmt } from "@/lib/i18n";

export function ProductCard({
  product: p,
  aspect = "aspect-[4/5]",
  tone = "light",
  sizes,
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
  const muted = tone === "light" ? "text-ash" : "text-stone";

  return (
    <article className="group relative">
      <div className={`relative overflow-hidden ${aspect}`}>
        <LocaleLink href={`/product/${p.slug}`} aria-label={fmt(t.product.view, { name })} className="absolute inset-0 block">
          <div className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.045]">
            <ProductStage product={p} className="size-full" />
          </div>
          {/* light sweep on hover */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -start-full w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[.07] to-transparent transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-[250%] rtl:group-hover:-translate-x-[250%]"
          />
        </LocaleLink>

        <span className="eyebrow pointer-events-none absolute start-5 top-5 text-ivory/70">N° {p.number}</span>

        <button
          type="button"
          onClick={() => wishlist.toggle(p.id)}
          aria-pressed={saved}
          aria-label={saved ? t.product.wishlistRemove : t.product.wishlistAdd}
          className="absolute end-3 top-3 grid size-11 place-items-center text-ivory/80 transition-colors hover:text-ivory"
        >
          <HeartIcon filled={saved} className={`size-5 transition-transform duration-500 ${saved ? "scale-110 text-bronze-light" : ""}`} />
        </button>

        {/* quick add: always visible on touch, revealed on hover for pointer devices */}
        <div className="absolute inset-x-3 bottom-3 transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => {
              cart.addProduct(p.id, 1, { open: false });
              track("add_to_cart", { item_id: p.id, value: p.price.AED, currency: "AED" });
              setAdded(true);
              window.setTimeout(() => setAdded(false), 1800);
            }}
            className="btn relative w-full overflow-hidden bg-ivory/95 text-obsidian hover:bg-ivory"
            aria-label={`${t.collection.quickAdd} — ${name}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={added ? "added" : "add"}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center gap-3"
              >
                {added ? t.collection.added : (
                  <>
                    <PlusIcon className="size-3.5" /> {t.collection.quickAdd}
                  </>
                )}
              </m.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className={`eyebrow ${muted}`}>{l(p.familyLabel)}</p>
          <h3 className={`font-display mt-2.5 leading-tight ${sizes === "lg" ? "text-3xl md:text-4xl" : "text-2xl"}`}>
            <LocaleLink href={`/product/${p.slug}`} className="hover:opacity-80">
              {name}
            </LocaleLink>
          </h3>
          <p className={`mt-2 text-sm ${muted}`}>{allNotes(p).map((n) => l(n.name)).join(" · ")}</p>
        </div>
        <Price price={p.price} className="shrink-0 pt-6 text-sm" />
      </div>
    </article>
  );
}
