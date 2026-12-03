"use client";

import Image from "next/image";
import { m, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { EASE } from "@/components/motion/ease";
import { useI18n } from "@/lib/i18n/provider";
import { products, type Product } from "@/lib/data/products";
import { getProductPhoto } from "@/lib/data/assets";

/**
 * The homepage opening: the four jars rise into place one after another
 * (curtain-style mask + slow settle), a soft light sweeps across them, and on
 * scroll each column drifts at its own depth. On desktop a hovered jar widens,
 * Apple-gallery style; every jar opens its product page.
 */
export function HeroLineup({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="relative">
      <ul className="grid grid-cols-2 gap-2.5 sm:flex sm:h-[min(24vw,330px)] sm:gap-3">
        {products.map((p, i) => (
          <Tile key={p.id} product={p} index={i} progress={progress} />
        ))}
      </ul>
    </div>
  );
}

// Each column drifts a different distance on scroll — gives depth without hijacking.
const DRIFT = [-30, -70, -45, -90];

function Tile({ product: p, index: i, progress }: { product: Product; index: number; progress: MotionValue<number> }) {
  const { l } = useI18n();
  const reduce = useReducedMotion();
  const y = useTransform(progress, [0, 1], [0, reduce ? 0 : DRIFT[i]]);
  const photo = getProductPhoto(p.id, "front");
  const delay = 0.55 + i * 0.16;
  const d = (s: number) => (reduce ? 0 : s);

  return (
    <m.li style={{ y }} className="group relative aspect-square sm:aspect-auto sm:h-full sm:flex-1 sm:transition-[flex-grow] sm:duration-[900ms] sm:ease-[cubic-bezier(.16,1,.3,1)] sm:hover:flex-[1.55]">
      <LocaleLink
        href={`/product/${p.slug}`}
        aria-label={l(p.name)}
        className="absolute inset-0 block overflow-hidden rounded-[var(--radius-card)] bg-linen shadow-[0_30px_60px_-34px_rgba(46,33,27,.55)]"
      >
        {/* curtain reveal: the mask lifts from the bottom while the photo settles */}
        <m.div
          className="absolute inset-0"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: d(1.3), delay: d(delay), ease: EASE.inOut }}
        >
          <m.div
            className="absolute inset-0"
            initial={{ scale: 1.25, y: "6%" }}
            animate={{ scale: 1, y: "0%" }}
            transition={{ duration: d(2.2), delay: d(delay), ease: EASE.out }}
          >
            {photo?.src && (
              <Image
                src={photo.src}
                alt={l(photo.alt)}
                fill
                priority
                sizes="(min-width: 640px) 30vw, 50vw"
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                style={{ objectPosition: "32% 50%" }}
              />
            )}
          </m.div>

          {/* one pass of soft light across the jar once it is revealed */}
          <m.span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -start-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
            initial={{ x: "0%" }}
            animate={{ x: reduce ? "0%" : "420%" }}
            transition={{ duration: d(1.6), delay: d(delay + 1.1), ease: EASE.inOut }}
            style={{ opacity: reduce ? 0 : 1 }}
          />

        </m.div>
      </LocaleLink>
    </m.li>
  );
}
