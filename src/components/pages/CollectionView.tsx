"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ProductStage } from "@/components/art/ProductStage";
import { Reveal } from "@/components/motion/Reveal";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { Price } from "@/components/ui/Price";
import { ArrowIcon } from "@/components/ui/Icons";
import { useI18n } from "@/lib/i18n/provider";
import { products, type Product } from "@/lib/data/products";
import { cart } from "@/lib/state/cart";

export function CollectionView() {
  const { t } = useI18n();
  return (
    <>
      <header className="grain relative bg-obsidian pb-16 pt-[calc(var(--header-h)+5rem)] text-ivory md:pb-24 md:pt-[calc(var(--header-h)+8rem)]">
        <div className="container-x relative z-[2]">
          <Reveal>
            <p className="eyebrow text-bronze">{t.collectionPage.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display mt-5 text-[clamp(3rem,9vw,8rem)] leading-[0.92]">{t.collectionPage.title}</h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-lg leading-relaxed text-ivory/65">{t.collectionPage.intro}</p>
          </Reveal>
          <nav aria-label={t.collectionPage.title} className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            {products.map((p) => (
              <a key={p.id} href={`#${p.slug}`} className="eyebrow link-line text-ivory/70 hover:text-ivory">
                {p.number} — {p.latinName}
              </a>
            ))}
          </nav>
        </div>
      </header>
      {products.map((p, i) => (
        <Chapter key={p.id} product={p} flip={i % 2 === 1} />
      ))}
    </>
  );
}

function Chapter({ product: p, flip }: { product: Product; flip: boolean }) {
  const { t, l } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["6%", "-6%"]);
  const numY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["30%", "-30%"]);

  return (
    <section
      ref={ref}
      id={p.slug}
      aria-labelledby={`${p.slug}-title`}
      className="relative scroll-mt-16 overflow-hidden py-20 text-ivory md:py-32"
      style={{ background: `linear-gradient(180deg, #101010 0%, ${p.packaging.bodyShade} 45%, #101010 100%)` }}
    >
      <m.span
        aria-hidden
        style={{ y: numY }}
        className={`font-display pointer-events-none absolute top-10 select-none text-[34vw] leading-none text-ivory/[.035] ${flip ? "start-[-4vw]" : "end-[-4vw]"}`}
      >
        {p.number}
      </m.span>
      <div className="container-x relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <m.div style={{ y }} className={`lg:col-span-7 ${flip ? "lg:order-2 lg:col-start-6" : ""}`}>
          <LocaleLink href={`/product/${p.slug}`} className="group block overflow-hidden" aria-label={l(p.name)}>
            <div className="transition-transform duration-[1600ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]">
              <ProductStage product={p} view="arch" className="aspect-[5/4]" title={`${l(p.name)} — ${t.common.concept}`} />
            </div>
          </LocaleLink>
        </m.div>
        <div className={`lg:col-span-4 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"}`}>
          <Reveal>
            <p className="eyebrow text-bronze">
              N° {p.number} · {l(p.familyLabel)}
            </p>
            <h2 id={`${p.slug}-title`} className="font-display mt-5 text-[clamp(2.6rem,5vw,4.4rem)] leading-[1]">
              {l(p.name)}
            </h2>
            <p className="font-display mt-4 text-xl italic text-ivory/70 rtl:not-italic">{l(p.tagline)}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-10 space-y-4 border-t border-ivory/10 pt-6 text-sm">
              {(["top", "heart", "base"] as const).map((layer) => (
                <div key={layer} className="flex gap-6">
                  <dt className="eyebrow w-20 shrink-0 pt-0.5 text-ivory/45">{t.product[layer]}</dt>
                  <dd className="text-ivory/85">{p.notes[layer].map((n) => l(n.name)).join(", ")}</dd>
                </div>
              ))}
              <div className="flex gap-6">
                <dt className="eyebrow w-20 shrink-0 pt-0.5 text-ivory/45">{t.product.character}</dt>
                <dd className="text-ivory/85">{l(p.character)}</dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={0.15}>
            <Price price={p.price} className="mt-8 block text-lg" />
          </Reveal>
          <Reveal delay={0.2} className="mt-6 flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => cart.addProduct(p.id)} className="btn btn-solid-light">
              {t.product.addToBag}
            </button>
            <LocaleLink href={`/product/${p.slug}`} className="eyebrow link-line inline-flex items-center gap-3">
              {t.collection.view} <ArrowIcon className="size-4" />
            </LocaleLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
