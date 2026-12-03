"use client";

import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Monogram } from "@/components/brand/Wordmark";
import { useI18n } from "@/lib/i18n/provider";

/** Typography-led manifesto; words illuminate as the visitor reads (scroll-linked). */
export function Manifesto() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });
  const words = t.manifesto.quote.split(" ");

  return (
    <section ref={ref} aria-label={t.manifesto.eyebrow} className="grain relative bg-obsidian py-32 text-ivory md:py-52">
      <div className="container-x relative z-[2]">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center gap-4 text-bronze">
            <Monogram className="h-6 w-auto" />
            <span className="eyebrow">{t.manifesto.eyebrow}</span>
          </div>
          <blockquote className="font-display mt-12 text-[clamp(1.9rem,4.2vw,3.9rem)] leading-[1.18] tracking-[-0.01em] rtl:leading-[1.6]">
            <p>
              {words.map((w, i) =>
                reduce ? (
                  <span key={i}>{w} </span>
                ) : (
                  <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                    {w}
                  </Word>
                ),
              )}
            </p>
          </blockquote>
          <div className="mt-14 h-px w-24 bg-bronze/60" />
        </div>
      </div>
    </section>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <m.span style={{ opacity }} className="inline">
      {children}{" "}
    </m.span>
  );
}
