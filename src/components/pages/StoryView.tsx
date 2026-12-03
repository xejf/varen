"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Jar } from "@/components/art/Jar";
import { CreamTexture, MarbleTexture, TravertineTexture } from "@/components/art/Textures";
import { Wordmark } from "@/components/brand/Wordmark";
import { Reveal, RevealLines } from "@/components/motion/Reveal";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { useI18n } from "@/lib/i18n/provider";
import { products } from "@/lib/data/products";

export function StoryView() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <>
      <section ref={ref} className="grain relative flex min-h-[92svh] items-end overflow-hidden bg-obsidian pb-20 text-ivory">
        <m.div style={{ scale, opacity }} className="absolute inset-0" aria-hidden>
          <MarbleTexture className="size-full opacity-70" seed={9} />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
        </m.div>
        <div className="container-x relative z-[2]">
          <Reveal>
            <p className="eyebrow text-bronze">{t.story.eyebrow}</p>
          </Reveal>
          <RevealLines as="h1" immediate lines={[t.story.title]} className="font-display mt-6 max-w-5xl text-[clamp(3rem,8vw,7rem)] leading-[0.95]" />
        </div>
      </section>

      <section className="paper py-24 md:py-40">
        <div className="container-x grid grid-cols-1 gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-snug text-balance">{t.story.p1}</p>
          </Reveal>
          <div className="space-y-8 leading-relaxed text-ash lg:col-span-5 lg:col-start-8 lg:pt-3">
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
            <div className="relative aspect-[4/3] overflow-hidden bg-[#cdbb9d]">
              <TravertineTexture className="absolute inset-0 size-full" />
              <div className="absolute inset-x-[8%] bottom-[14%] flex items-end justify-center">
                {products.map((p, i) => (
                  <Jar key={p.id} packaging={p.packaging} label={p.latinName} className="-mx-[2%] w-[24%]" style={{ transform: `translateY(${[6, 2, 0, 2, 6][i]}%)`, zIndex: [1, 2, 3, 2, 1][i] }} />
                ))}
              </div>
            </div>
            <p className="eyebrow mt-3 text-stone">{t.common.concept}</p>
          </Reveal>
          <Reveal className="md:col-span-4 md:col-start-9 md:mt-40" y={80} delay={0.1}>
            <div className="relative aspect-[3/4] overflow-hidden">
              <CreamTexture className="size-full" seed={5} />
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="values-title" className="bg-espresso py-24 text-ivory md:py-36">
        <div className="container-x">
          <h2 id="values-title" className="eyebrow text-bronze">{t.story.valuesTitle}</h2>
          <ol className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
            {[
              [t.story.v1t, t.story.v1b],
              [t.story.v2t, t.story.v2b],
              [t.story.v3t, t.story.v3b],
            ].map(([title, body], i) => (
              <Reveal as="li" key={title} delay={i * 0.1} className="border-t border-ivory/15 pt-8">
                <p className="eyebrow text-ivory/40">0{i + 1}</p>
                <p className="font-display mt-5 text-3xl">{title}</p>
                <p className="mt-4 leading-relaxed text-ivory/65">{body}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-24 flex flex-col items-center gap-10 text-center">
            <Wordmark className="h-6 w-auto text-ivory/80" />
            <LocaleLink href="/collection" className="btn btn-solid-light">
              {t.story.cta}
            </LocaleLink>
          </div>
        </div>
      </section>
    </>
  );
}
