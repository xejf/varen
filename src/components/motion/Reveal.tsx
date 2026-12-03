"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { EASE } from "./ease";

/** Fades and lifts content into place once, when it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
  amount = 0.25,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "p" | "span" | "header";
  amount?: number;
}) {
  const reduce = useReducedMotion();
  const Comp = m[as];
  return (
    <Comp
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: reduce ? 0.3 : 1.1, ease: EASE.out, delay }}
    >
      {children}
    </Comp>
  );
}

/**
 * Editorial headline reveal: each line rises from behind a mask.
 * Pass lines explicitly so breaks are art-directed rather than accidental.
 */
export function RevealLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  as = "h2",
  immediate = false,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "blockquote";
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const Comp = m[as];
  const anim = immediate ? "animate" : "whileInView";
  return (
    <Comp
      className={className}
      initial="hidden"
      {...{ [anim]: "show" }}
      viewport={{ once: true, amount: 0.4 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <m.span
            className={`block ${lineClassName ?? ""}`}
            variants={{
              hidden: reduce ? { opacity: 0 } : { y: "105%", opacity: 0 },
              show: { y: "0%", opacity: 1, transition: { duration: reduce ? 0.3 : 1.25, ease: EASE.out } },
            }}
          >
            {line}
          </m.span>
        </span>
      ))}
    </Comp>
  );
}
