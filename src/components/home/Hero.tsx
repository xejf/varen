"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { PhotoSlot } from "@/components/art/PhotoSlot";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { ArrowIcon } from "@/components/ui/Icons";
import { EASE } from "@/components/motion/ease";
import { useI18n } from "@/lib/i18n/provider";
import { getEditorialPhoto } from "@/lib/data/assets";

/**
 * Apple-style campaign opening: centred type on navy velvet, then one large
 * photograph that rises and settles as you scroll (scroll-linked, never
 * hijacked).
 */
export function Hero() {
  const { t, l } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const photoScale = useTransform(scrollYProgress, [0, 0.6], [1, reduce ? 1 : 1.04]);
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-6%"]);
  const textY = useTransform(scrollYProgress, [0, 0.5], ["0%", reduce ? "0%" : "-40%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const photo = getEditorialPhoto("hero-campaign");
  const mobile = getEditorialPhoto("hero-mobile");

  return (
    <section ref={ref} aria-labelledby="hero-title" className="paper sunlight overflow-hidden text-espresso">
      <div className="relative z-[2] container-x flex flex-col items-center pt-[calc(var(--header-h)+3.5rem)] text-center md:pt-[calc(var(--header-h)+5.5rem)]">
        <m.div style={{ y: textY, opacity: textOpacity }} className="flex flex-col items-center">
          <m.p
            className="eyebrow text-stone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            {t.hero.eyebrow}
          </m.p>
          <h1 id="hero-title" className="font-display mt-6 text-[clamp(3.2rem,8.6vw,8rem)] leading-[0.95] tracking-[-0.01em] rtl:leading-[1.2]">
            <HeroLine delay={0.4}>{t.hero.title1}</HeroLine>
            <HeroLine delay={0.55} className="italic text-bronze rtl:not-italic">
              {t.hero.title2}
            </HeroLine>
          </h1>
          <m.p
            className="mt-6 max-w-md text-[15px] leading-relaxed text-stone md:text-[17px]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.9, ease: EASE.out }}
          >
            {t.hero.body}
          </m.p>
          <m.div
            className="mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.1, ease: EASE.out }}
          >
            <LocaleLink href="/shop" className="btn btn-solid-dark group w-full sm:w-auto">
              {t.hero.primary}
              <ArrowIcon className="size-4 transition-transform duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </LocaleLink>
            <LocaleLink href="/scent-finder" className="btn btn-ghost-dark w-full sm:w-auto">
              {t.hero.secondary}
            </LocaleLink>
          </m.div>
        </m.div>

        <m.div
          style={{ scale: photoScale, y: photoY }}
          className="mt-14 w-full max-w-6xl pb-10 md:mt-20 md:pb-16"
        >
          <PhotoSlot
            src={mobile?.src}
            alt={mobile ? l(mobile.alt) : t.hero.caption}
            shot="Hero · Campaign"
            mark="VAREN"
            priority
            sizes="100vw"
            className="aspect-[6/7] w-full shadow-[0_30px_80px_-40px_rgba(46,33,27,.45)] ring-1 ring-espresso/10 sm:hidden"
          />
          <PhotoSlot
            src={photo?.src}
            alt={photo ? l(photo.alt) : t.hero.caption}
            shot="Hero · Campaign"
            mark="VAREN"
            priority
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="hidden aspect-[24/7] w-full shadow-[0_30px_80px_-40px_rgba(46,33,27,.45)] ring-1 ring-espresso/10 sm:block"
          />
          <m.p
            className="eyebrow mt-5 text-taupe"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.6 }}
          >
            {t.hero.caption}
          </m.p>
        </m.div>
      </div>
    </section>
  );
}

function HeroLine({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <m.span
        className={`block ${className ?? ""}`}
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.4, delay, ease: EASE.out }}
      >
        {children}
      </m.span>
    </span>
  );
}
