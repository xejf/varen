"use client";

import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { Jar } from "@/components/art/Jar";
import { CreamTexture, MarbleTexture, TravertineTexture } from "@/components/art/Textures";
import { Reveal } from "@/components/motion/Reveal";
import { EASE } from "@/components/motion/ease";
import { useI18n } from "@/lib/i18n/provider";
import { products, getProduct } from "@/lib/data/products";

const velvet = getProduct("royal-velvet")!;

/**
 * Apple-style pinned sequence: the visual stays fixed while the three steps
 * advance with the scroll. On small screens it becomes a simple stacked story.
 */
export function Ritual() {
  const { t } = useI18n();
  const steps = [
    { n: "01", title: t.ritual.s1t, body: t.ritual.s1b },
    { n: "02", title: t.ritual.s2t, body: t.ritual.s2b },
    { n: "03", title: t.ritual.s3t, body: t.ritual.s3b },
  ];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(2, Math.floor(v * 3))));

  return (
    <section aria-labelledby="ritual-title" className="relative bg-obsidian text-ivory">
      <div className="container-x pb-10 pt-24 md:pt-36">
        <Reveal>
          <p className="eyebrow text-bronze">{t.ritual.eyebrow}</p>
          <h2 id="ritual-title" className="font-display mt-6 max-w-3xl text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02]">
            {t.ritual.title}
          </h2>
        </Reveal>
      </div>

      {/* desktop pinned sequence */}
      <div ref={ref} className="relative hidden h-[300vh] lg:block">
        <div className="sticky top-0 flex h-screen items-center">
          <div className="container-x grid grid-cols-12 items-center gap-8">
            <ol className="col-span-5 space-y-14">
              {steps.map((s, i) => (
                <li key={s.n} className="transition-opacity duration-700" style={{ opacity: active === i ? 1 : 0.28 }}>
                  <p className="eyebrow text-bronze">{s.n}</p>
                  <p className="font-display mt-4 text-4xl leading-tight xl:text-[2.75rem]">{s.title}</p>
                  <AnimatePresence initial={false}>
                    {active === i && (
                      <m.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.6, ease: EASE.out }}
                        className="max-w-md overflow-hidden pt-4 leading-relaxed text-ivory/65"
                      >
                        {s.body}
                      </m.p>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ol>
            <div className="col-span-6 col-start-7">
              <div className="relative aspect-[4/5] overflow-hidden">
                <AnimatePresence initial={false}>
                  <m.div
                    key={active}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.1, ease: EASE.out }}
                  >
                    <RitualVisual step={active} />
                  </m.div>
                </AnimatePresence>
                <div className="absolute bottom-5 end-5 flex gap-2">
                  {steps.map((s, i) => (
                    <span key={s.n} className="h-px w-8 bg-ivory/25">
                      <m.span className="block h-px bg-ivory" animate={{ width: active >= i ? "100%" : "0%" }} transition={{ duration: 0.6 }} />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* mobile / tablet: stacked */}
      <ol className="container-x space-y-20 pb-28 pt-8 lg:hidden">
        {steps.map((s, i) => (
          <Reveal as="li" key={s.n}>
            <div className="relative aspect-[4/5] overflow-hidden">
              <RitualVisual step={i} />
            </div>
            <p className="eyebrow mt-8 text-bronze">{s.n}</p>
            <p className="font-display mt-3 text-3xl leading-tight">{s.title}</p>
            <p className="mt-3 leading-relaxed text-ivory/65">{s.body}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function RitualVisual({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className="relative size-full">
        <CreamTexture className="absolute inset-0 size-full" seed={31} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="relative size-full overflow-hidden bg-[#cdbb9d]">
        <TravertineTexture tone="light" className="absolute inset-0 size-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/35" />
        <div className="absolute inset-x-[6%] bottom-[16%] flex items-end justify-center">
          {products.map((p, i) => (
            <Jar
              key={p.id}
              packaging={p.packaging}
              label={p.latinName}
              className="-mx-[3%] w-[26%]"
              style={{ zIndex: i === 2 ? 3 : i === 1 || i === 3 ? 2 : 1, transform: `translateY(${[8, 3, 0, 3, 8][i]}%)` }}
            />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="relative size-full overflow-hidden bg-obsidian">
      <MarbleTexture className="absolute inset-0 size-full opacity-80" seed={41} />
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgba(182,154,112,.22),transparent)]" />
      <div className="absolute inset-x-0 bottom-[14%] flex items-end justify-center gap-[2%]">
        <Flacon className="w-[24%]" />
        <Jar packaging={velvet.packaging} label={velvet.latinName} reflection className="w-[48%]" />
      </div>
    </div>
  );
}

/** A generic, unbranded fragrance flacon — represents "your fragrance". */
function Flacon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 240" className={className} aria-hidden>
      <defs>
        <linearGradient id="fl-glass" x1="0" x2="1">
          <stop offset="0" stopColor="#3b2f22" stopOpacity=".9" />
          <stop offset=".25" stopColor="#c7a36c" stopOpacity=".55" />
          <stop offset=".5" stopColor="#7a5a32" stopOpacity=".6" />
          <stop offset="1" stopColor="#1d150d" stopOpacity=".95" />
        </linearGradient>
        <linearGradient id="fl-cap" x1="0" x2="1">
          <stop offset="0" stopColor="#1a1a1a" />
          <stop offset=".35" stopColor="#4a4a4a" />
          <stop offset="1" stopColor="#0a0a0a" />
        </linearGradient>
      </defs>
      <rect x="44" y="20" width="32" height="44" fill="url(#fl-cap)" />
      <rect x="50" y="64" width="20" height="12" fill="#2a2520" />
      <rect x="14" y="76" width="92" height="150" rx="3" fill="url(#fl-glass)" />
      <rect x="20" y="82" width="6" height="138" fill="#fff" opacity=".12" />
      <rect x="14" y="76" width="92" height="150" rx="3" fill="none" stroke="#e8d5b0" strokeOpacity=".25" />
      <ellipse cx="60" cy="230" rx="52" ry="6" fill="#000" opacity=".5" />
    </svg>
  );
}
