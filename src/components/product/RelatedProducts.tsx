"use client";

import { ProductCard } from "./ProductCard";
import { Reveal } from "@/components/motion/Reveal";
import { useI18n } from "@/lib/i18n/provider";
import { getProductById, products } from "@/lib/data/products";

/** Related by shared fragrance families, weighted. */
export function RelatedProducts({ current }: { current: string }) {
  const { t } = useI18n();
  const base = getProductById(current);
  if (!base) return null;
  const score = (id: string) => {
    const p = getProductById(id)!;
    return p.families.reduce((s, f) => s + (base.families.find((b) => b.id === f.id)?.weight ?? 0) * f.weight, 0);
  };
  const related = products
    .filter((p) => p.id !== current)
    .sort((a, b) => score(b.id) - score(a.id))
    .slice(0, 3);

  return (
    <section aria-labelledby="related-title" className="paper py-24 md:py-32">
      <div className="container-x">
        <h2 id="related-title" className="font-display text-[clamp(2rem,4vw,3.4rem)]">
          {t.product.related}
        </h2>
        <div className="no-scrollbar -mx-5 mt-12 flex snap-x gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
          {related.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="w-[75vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none">
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
