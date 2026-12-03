"use client";

import Image from "next/image";
import { m, useReducedMotion } from "motion/react";
import { EASE } from "@/components/motion/ease";

/**
 * Photograph that opens like a gallery reveal: the frame widens from a soft
 * inset while the picture settles from a slight zoom. Plays once, when it
 * enters the view (or immediately for above-the-fold images).
 */
export function RevealImage({
  src,
  alt,
  sizes,
  priority,
  immediate,
  focus,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  immediate?: boolean;
  /** CSS object-position, e.g. "35% 50%". */
  focus?: string;
}) {
  const reduce = useReducedMotion();
  const show = { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 };
  const trigger = immediate ? { animate: show } : { whileInView: show, viewport: { once: true, amount: 0.25 } };
  return (
    <m.div
      className="absolute inset-0"
      initial={{ clipPath: "inset(8% 6% 8% 6%)", opacity: 0 }}
      {...trigger}
      transition={{ duration: reduce ? 0 : 1.4, ease: EASE.out, delay: immediate ? 0.35 : 0 }}
    >
      <m.div
        className="absolute inset-0"
        initial={{ scale: 1.12 }}
        {...(immediate ? { animate: { scale: 1 } } : { whileInView: { scale: 1 }, viewport: { once: true, amount: 0.25 } })}
        transition={{ duration: reduce ? 0 : 2.4, ease: EASE.out, delay: immediate ? 0.35 : 0 }}
      >
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" style={focus ? { objectPosition: focus } : undefined} />
      </m.div>
    </m.div>
  );
}
