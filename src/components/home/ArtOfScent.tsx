"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { PhotoSlot } from "@/components/art/PhotoSlot";
import { getEditorialPhoto } from "@/lib/data/assets";
import { ProductStage } from "@/components/art/ProductStage";
import { Reveal, RevealLines } from "@/components/motion/Reveal";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { ArrowIcon } from "@/components/ui/Icons";
import { useI18n } from "@/lib/i18n/provider";
import { getProduct } from "@/lib/data/products";

const tobacco = getProduct("golden-tobacco")!;

export function ArtOfScent() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["8%", "-8%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["22%", "-18%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["34%", "-26%"]);
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.12, 1]);

  return (
    <section ref={ref} aria-labelledby="art-title" className="velvet-royal relative overflow-hidden py-28 text-cream md:py-44">
      <div className="container-x relative z-[2] grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow text-sand">{t.art.eyebrow}</p>
            </Reveal>
            <RevealLines
              as="h2"
              lines={[t.art.title]}
              className="font-display mt-7 text-[clamp(2.5rem,5.2vw,5rem)] leading-[1.02] text-balance"
            />
            <Reveal delay={0.1} className="mt-10 max-w-md space-y-6 leading-relaxed text-cream/70">
              <p>{t.art.p1}</p>
              <p>{t.art.p2}</p>
            </Reveal>
            <Reveal delay={0.2}>
              <LocaleLink href="/story" className="eyebrow link-line mt-10 inline-flex items-center gap-3 text-cream">
                {t.art.cta} <ArrowIcon className="size-4" />
              </LocaleLink>
            </Reveal>
          </div>
        </div>

        <div className="relative grid grid-cols-2 gap-4 md:gap-6 lg:col-span-6 lg:col-start-7">
          <m.figure style={{ y: y1 }} className="col-span-2">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[var(--radius-card)]">
              <m.div style={{ scale }} className="absolute inset-0">
                <PhotoSlot src={getEditorialPhoto("art-cream")?.src} shot="Art · Cream" tone="light" rounded={false} className="size-full" />
              </m.div>
            </div>
            <figcaption className="mt-4 flex justify-between text-xs text-cream/50">
              <span className="eyebrow">01 — {t.art.m1}</span>
              <span>{t.common.concept}</span>
            </figcaption>
          </m.figure>
          <m.figure style={{ y: y2 }}>
            <PhotoSlot src={getEditorialPhoto("art-materials")?.src} shot="Art · Materials" tint="#9a7a5c" className="aspect-[3/4] w-full" />
            <figcaption className="eyebrow mt-4 text-cream/50">02 — {t.art.m2}</figcaption>
          </m.figure>
          <m.figure style={{ y: y3 }} className="mt-16">
            <ProductStage product={tobacco} view="lid" className="aspect-[3/4]" />
            <figcaption className="eyebrow mt-4 text-cream/50">03 — {t.art.m3}</figcaption>
          </m.figure>
        </div>
      </div>
    </section>
  );
}
