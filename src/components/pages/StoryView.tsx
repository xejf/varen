"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { PhotoSlot } from "@/components/art/PhotoSlot";
import { getEditorialPhoto } from "@/lib/data/assets";
import { Wordmark } from "@/components/brand/Wordmark";
import { Reveal, RevealLines } from "@/components/motion/Reveal";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { useI18n } from "@/lib/i18n/provider";

export function StoryView() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <>
      <section ref={ref} className="velvet relative flex min-h-[92svh] items-end overflow-hidden pb-20 text-cream">
        <m.div style={{ scale, opacity }} className="absolute inset-0 z-[1]" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_75%_25%,rgba(84,108,170,.35),transparent_70%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-transparent" />
        </m.div>
        <div className="container-x relative z-[2]">
          <Reveal>
            <p className="eyebrow text-sand">{t.story.eyebrow}</p>
          </Reveal>
          <RevealLines as="h1" immediate lines={[t.story.title]} className="font-display mt-6 max-w-5xl text-[clamp(3rem,8vw,7rem)] leading-[0.95]" />
        </div>
      </section>

      <section className="paper py-24 md:py-40">
        <div className="container-x grid grid-cols-1 gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-snug text-balance">{t.story.p1}</p>
          </Reveal>
          <div className="space-y-8 leading-relaxed text-stone lg:col-span-5 lg:col-start-8 lg:pt-3">
            <Reveal delay={0.1}>
              <p>{t.story.p2}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <p>{t.story.p3}</p>
            </Reveal>
          </div>
        </div>

        <div className="container-x mt-24 grid grid-cols-1 gap-4 md:mt-36 md:grid-cols-12">
          <Reveal className="md:col-span-7" y={50}>
            <PhotoSlot src={getEditorialPhoto("story-lineup")?.src} shot="Story · Lineup" mark="I—V" sub="Collection I" className="aspect-[4/3] w-full" />
            <p className="eyebrow mt-3 text-taupe">{t.common.concept}</p>
          </Reveal>
          <Reveal className="md:col-span-4 md:col-start-9 md:mt-40" y={80} delay={0.1}>
            <PhotoSlot src={getEditorialPhoto("story-texture")?.src} shot="Story · Texture" tone="light" className="aspect-[3/4] w-full" />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="values-title" className="velvet-royal py-24 text-cream md:py-36">
        <div className="container-x relative z-[2]">
          <h2 id="values-title" className="eyebrow text-sand">{t.story.valuesTitle}</h2>
          <ol className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
            {[
              [t.story.v1t, t.story.v1b],
              [t.story.v2t, t.story.v2b],
              [t.story.v3t, t.story.v3b],
            ].map(([title, body], i) => (
              <Reveal as="li" key={title} delay={i * 0.1} className="border-t border-cream/15 pt-8">
                <p className="eyebrow text-cream/40">0{i + 1}</p>
                <p className="font-display mt-5 text-3xl">{title}</p>
                <p className="mt-4 leading-relaxed text-cream/65">{body}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-24 flex flex-col items-center gap-10 text-center">
            <Wordmark className="h-6 w-auto text-cream/80" />
            <LocaleLink href="/collection" className="btn btn-solid-light">
              {t.story.cta}
            </LocaleLink>
          </div>
        </div>
      </section>
    </>
  );
}
