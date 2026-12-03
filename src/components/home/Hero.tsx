"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Jar } from "@/components/art/Jar";
import { MarbleTexture, SmokeTexture, TravertineTexture } from "@/components/art/Textures";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { ArrowIcon } from "@/components/ui/Icons";
import { EASE } from "@/components/motion/ease";
import { useI18n } from "@/lib/i18n/provider";
import { getProduct } from "@/lib/data/products";

const hero = getProduct("midnight-oud")!;

export function Hero() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Scroll choreography — gentle, physical, never hijacking.
  const jarY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-14%"]);
  const jarScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  const archY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "10%"]);
  const glow = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-30%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="grain relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-obsidian text-ivory"
    >
      {/* back wall: dark stone */}
      <m.div
        aria-hidden
        className="absolute inset-0 -z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.4, ease: EASE.apple }}
      >
        <MarbleTexture className="absolute inset-0 size-full opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_40%,transparent_0%,rgba(10,9,8,.55)_55%,#0a0908_100%)]" />
      </m.div>

      {/* architectural arch with warm light */}
      <m.div
        aria-hidden
        style={{ y: archY }}
        className="absolute bottom-[51%] start-1/2 -z-10 h-[37%] w-[70%] max-w-[560px] -translate-x-1/2 rtl:translate-x-1/2 md:bottom-[16%] md:start-[66%] md:h-[74%] md:w-[36%]"
      >
        <m.div
          className="absolute inset-0 overflow-hidden rounded-t-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.2, delay: 0.3, ease: EASE.apple }}
        >
          <TravertineTexture tone="warm" className="absolute inset-0 size-full" />
          <m.div
            style={{ opacity: glow }}
            className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_70%,rgba(255,214,160,.55),rgba(182,154,112,.15)_55%,transparent_80%)] mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/60" />
          {/* light sweep */}
          <div className="absolute inset-y-0 -start-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent motion-safe:animate-[sweep_9s_ease-in-out_2.5s_infinite]" />
        </m.div>
        {/* arch reveal edge */}
        <div className="absolute inset-0 rounded-t-full ring-1 ring-inset ring-bronze/25" />
      </m.div>

      {/* incense haze */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-40 mix-blend-screen motion-safe:animate-[haze_16s_ease-in-out_infinite]">
        <SmokeTexture className="size-full" />
      </div>

      {/* floor */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[51%] bg-gradient-to-b from-[#0c0b0a] to-[#050505] md:h-[16%]" />
      <div aria-hidden className="absolute inset-x-0 bottom-[51%] -z-10 h-px md:bottom-[16%] bg-gradient-to-r from-transparent via-bronze/30 to-transparent" />

      {/* product on plinth */}
      <m.div
        style={{ y: jarY, scale: jarScale }}
        className="absolute bottom-[42%] start-1/2 w-[min(46vw,260px)] -translate-x-1/2 rtl:translate-x-1/2 md:bottom-[8%] md:start-[66%] md:w-[min(24vw,380px)]"
      >
        <m.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 2, delay: 0.6, ease: EASE.out }}
          className="motion-safe:animate-[drift_14s_ease-in-out_3s_infinite]"
        >
          <Jar packaging={hero.packaging} label={hero.latinName} number={hero.number} reflection title={t.hero.caption} className="relative z-10 w-full" />
        </m.div>
        {/* plinth */}
        <m.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.4 }}
          className="relative -mt-[22%] h-12 md:h-24"
        >
          <div className="absolute inset-x-[-8%] top-0 h-[22px] overflow-hidden rounded-[50%] bg-[#cdbb9d]">
            <TravertineTexture tone="light" className="size-full opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-black/30" />
          </div>
          <div className="absolute inset-x-[-8%] top-[11px] bottom-0 overflow-hidden bg-[#8d7556]">
            <TravertineTexture tone="warm" className="size-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/10 to-black/80" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />
          </div>
        </m.div>
      </m.div>

      {/* copy */}
      <m.div style={{ y: textY, opacity: textOpacity }} className="container-x relative flex h-full flex-col justify-end pb-[max(2.5rem,env(safe-area-inset-bottom))] md:justify-center md:pb-0">
        <div className="max-w-xl md:max-w-[48%]">
          <m.p
            className="eyebrow text-bronze"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.9 }}
          >
            {t.hero.eyebrow}
          </m.p>
          <h1 id="hero-title" className="font-display mt-6 text-[clamp(2.9rem,7vw,6.6rem)] leading-[0.92] tracking-[-0.02em] [text-shadow:0_2px_40px_rgba(0,0,0,.6)] rtl:leading-[1.15]">
            <HeroLine delay={1.0}>{t.hero.title1}</HeroLine>
            <HeroLine delay={1.15} className="italic text-ivory/90 rtl:not-italic">
              {t.hero.title2}
            </HeroLine>
          </h1>
          <m.p
            className="mt-5 max-w-sm text-[15px] md:mt-7 leading-relaxed text-ivory/75 [text-shadow:0_1px_20px_rgba(0,0,0,.8)] md:text-base"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.5, ease: EASE.out }}
          >
            {t.hero.body}
          </m.p>
          <m.div
            className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-9"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.7, ease: EASE.out }}
          >
            <LocaleLink href="/collection" className="btn btn-solid-light group">
              {t.hero.primary}
              <ArrowIcon className="size-4 transition-transform duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </LocaleLink>
            <LocaleLink href="/scent-finder" className="btn btn-ghost-light">
              {t.hero.secondary}
            </LocaleLink>
          </m.div>
        </div>
      </m.div>

      {/* caption + scroll cue */}
      <m.div
        className="pointer-events-none absolute inset-x-0 bottom-6 hidden md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1.2 }}
      >
        <div className="container-x flex items-end justify-between">
          <div className="flex items-center gap-3 text-ivory/50">
            <span className="relative block h-10 w-px overflow-hidden bg-ivory/15">
              <span className="absolute inset-0 bg-ivory/70 motion-safe:animate-[scrollcue_2.4s_ease-in-out_infinite]" />
            </span>
            <span className="eyebrow">{t.hero.scroll}</span>
          </div>
          <p className="eyebrow text-end text-ivory/45">
            {t.hero.caption}
            <span className="mt-2 block text-[10px] tracking-[0.2em] text-ivory/30">{t.common.concept}</span>
          </p>
        </div>
      </m.div>
    </section>
  );
}

function HeroLine({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <m.span
        className={`block ${className ?? ""}`}
        initial={reduce ? { opacity: 0 } : { y: "110%" }}
        animate={reduce ? { opacity: 1 } : { y: "0%" }}
        transition={{ duration: 1.5, delay, ease: EASE.out }}
      >
        {children}
      </m.span>
    </span>
  );
}
