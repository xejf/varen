"use client";

import { ProductCard } from "@/components/product/ProductCard";
import { Reveal, RevealLines } from "@/components/motion/Reveal";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { ArrowIcon } from "@/components/ui/Icons";
import { useI18n } from "@/lib/i18n/provider";
import { products } from "@/lib/data/products";

/** The collection as a calm two-up grid of cards, centred title above. */
export function CollectionSection() {
  const { t, locale } = useI18n();
  return (
    <section id="collection" aria-labelledby="collection-title" className="paper sunlight py-20 md:py-32">
      <div className="container-x">
        <header className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow text-stone">{t.collection.eyebrow}</p>
          </Reveal>
          <RevealLines
            lines={[t.collection.title]}
            className="font-display mt-5 text-[clamp(2.6rem,5.4vw,4.4rem)] leading-[1.05] italic rtl:not-italic"
          />
          <Reveal delay={0.1}>
            <p lang={locale === "en" ? "ar" : "en"} dir={locale === "en" ? "rtl" : "ltr"} className="mt-3 text-[15px] text-stone">
              {t.collection.altTitle}
            </p>
          </Reveal>
        </header>

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-5 md:mt-16 md:grid-cols-2 md:gap-6 md:[&>*:last-child:nth-child(odd)]:col-span-2 md:[&>*:last-child:nth-child(odd)]:mx-auto md:[&>*:last-child:nth-child(odd)]:w-[calc(50%-.75rem)]">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 0.1} y={40}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <LocaleLink href="/shop" className="eyebrow link-line inline-flex items-center gap-3">
            {t.collection.viewAll}
            <ArrowIcon className="size-4" />
          </LocaleLink>
        </div>
      </div>
    </section>
  );
}
