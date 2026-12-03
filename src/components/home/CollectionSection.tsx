"use client";

import { ProductCard } from "@/components/product/ProductCard";
import { Reveal, RevealLines } from "@/components/motion/Reveal";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { ArrowIcon } from "@/components/ui/Icons";
import { useI18n } from "@/lib/i18n/provider";
import { products } from "@/lib/data/products";

/** Editorial, asymmetric placement — art-directed per slot on desktop. */
const SLOTS = [
  { cls: "md:col-span-7", aspect: "aspect-[5/6]", size: "lg" as const },
  { cls: "md:col-span-4 md:col-start-9 md:mt-56", aspect: "aspect-[3/4]", size: "md" as const },
  { cls: "md:col-span-4 md:mt-8", aspect: "aspect-[3/4]", size: "md" as const },
  { cls: "md:col-span-4 md:mt-48", aspect: "aspect-[3/4]", size: "md" as const },
  { cls: "md:col-span-4 md:mt-20", aspect: "aspect-[3/4]", size: "md" as const },
];

export function CollectionSection() {
  const { t } = useI18n();
  return (
    <section id="collection" aria-labelledby="collection-title" className="paper relative py-24 md:py-40">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Reveal>
              <p className="eyebrow text-bronze-deep">{t.collection.eyebrow}</p>
            </Reveal>
            <RevealLines
              lines={[t.collection.title]}
              className="font-display mt-6 text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02] text-balance"
            />
          </div>
          <Reveal className="md:col-span-4 md:col-start-9" delay={0.15}>
            <p className="text-pretty leading-relaxed text-ash">{t.collection.intro}</p>
            <LocaleLink href="/shop" className="eyebrow link-line group mt-8 inline-flex items-center gap-3">
              {t.collection.viewAll}
              <ArrowIcon className="size-4" />
            </LocaleLink>
          </Reveal>
        </div>

        {/* mobile: native horizontal rail with snap */}
        <div className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:hidden">
          {products.map((p) => (
            <div key={p.id} className="w-[78vw] max-w-[340px] shrink-0 snap-start">
              <ProductCard product={p} />
            </div>
          ))}
        </div>

        {/* desktop: editorial grid */}
        <div className="mt-24 hidden gap-x-8 gap-y-20 md:grid md:grid-cols-12">
          {products.map((p, i) => (
            <Reveal key={p.id} className={SLOTS[i]?.cls} delay={(i % 2) * 0.12} y={60}>
              <ProductCard product={p} aspect={SLOTS[i]?.aspect} sizes={SLOTS[i]?.size} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
