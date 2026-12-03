"use client";

import { ProductCard } from "@/components/product/ProductCard";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { useI18n } from "@/lib/i18n/provider";
import { useWishlist } from "@/lib/state/wishlist";
import { getProductById } from "@/lib/data/products";

export function WishlistView() {
  const { t } = useI18n();
  const ids = useWishlist((s) => s.ids);
  const items = ids.map(getProductById).filter((p): p is NonNullable<typeof p> => !!p);
  if (!items.length) {
    return (
      <div className="py-20 text-center">
        <p className="font-display text-3xl text-obsidian/70">{t.wishlist.empty}</p>
        <LocaleLink href="/collection" className="btn btn-solid-dark mt-10">
          {t.cart.emptyCta}
        </LocaleLink>
      </div>
    );
  }
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <li key={p.id}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
