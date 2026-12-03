"use client";

import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { PhotoSlot } from "@/components/art/PhotoSlot";
import { getEditorialPhoto } from "@/lib/data/assets";
import { Reveal } from "@/components/motion/Reveal";
import { EASE } from "@/components/motion/ease";
import { useI18n } from "@/lib/i18n/provider";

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
    <section aria-labelledby="ritual-title" className="velvet text-cream">
      <div className="container-x pb-10 pt-24 md:pt-36">
        <Reveal>
          <p className="eyebrow text-sand">{t.ritual.eyebrow}</p>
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
                  <p className="eyebrow text-sand">{s.n}</p>
                  <p className="font-display mt-4 text-4xl leading-tight xl:text-[2.75rem]">{s.title}</p>
                  <AnimatePresence initial={false}>
                    {active === i && (
                      <m.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.6, ease: EASE.out }}
                        className="max-w-md overflow-hidden pt-4 leading-relaxed text-cream/65"
                      >
                        {s.body}
                      </m.p>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ol>
            <div className="col-span-6 col-start-7">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)]">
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
                    <span key={s.n} className="h-px w-8 bg-cream/25">
                      <m.span className="block h-px bg-cream" animate={{ width: active >= i ? "100%" : "0%" }} transition={{ duration: 0.6 }} />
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
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)]">
              <RitualVisual step={i} />
            </div>
            <p className="eyebrow mt-8 text-sand">{s.n}</p>
            <p className="font-display mt-3 text-3xl leading-tight">{s.title}</p>
            <p className="mt-3 leading-relaxed text-cream/65">{s.body}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

const RITUAL_SHOTS = ["ritual-1", "ritual-2", "ritual-3"] as const;
const RITUAL_MARKS = ["I", "II", "III"];

function RitualVisual({ step }: { step: number }) {
  const id = RITUAL_SHOTS[step];
  const photo = getEditorialPhoto(id);
  return (
    <PhotoSlot
      src={photo?.src}
      shot={`Ritual · ${RITUAL_MARKS[step]}`}
      tone={step === 0 ? "light" : "dark"}
      tint={step === 2 ? "#9a7a5c" : undefined}
      mark={RITUAL_MARKS[step]}
      rounded={false}
      className="size-full"
    />
  );
}
