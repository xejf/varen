"use client";

import { AnimatePresence, m } from "motion/react";
import { useState } from "react";
import { EASE } from "@/components/motion/ease";
import { useI18n } from "@/lib/i18n/provider";
import type { Product } from "@/lib/data/products";

type Layer = "top" | "heart" | "base";
const LAYERS: Layer[] = ["top", "heart", "base"];

/**
 * Interactive fragrance pyramid. Three clip-path bands form the triangle;
 * selecting one reveals that layer's notes. Fully keyboard accessible
 * (tabs pattern, arrow keys).
 */
export function FragrancePyramid({ product }: { product: Product }) {
  const { t, l } = useI18n();
  const [active, setActive] = useState<Layer>("top");
  const accent = product.packaging.accent;

  const label: Record<Layer, string> = { top: t.product.top, heart: t.product.heart, base: t.product.base };
  const desc: Record<Layer, string> = { top: t.product.topDesc, heart: t.product.heartDesc, base: t.product.baseDesc };

  // band geometry (percent of the square container)
  const gap = 2.2;
  const band = (i: number) => {
    const y0 = (i / 3) * 100 + (i ? gap / 2 : 0);
    const y1 = ((i + 1) / 3) * 100 - (i < 2 ? gap / 2 : 0);
    const hw = (y: number) => y / 2; // half-width at y (apex at 50%,0)
    return i === 0
      ? `polygon(50% 0%, ${50 + hw(y1)}% ${y1}%, ${50 - hw(y1)}% ${y1}%)`
      : `polygon(${50 - hw(y0)}% ${y0}%, ${50 + hw(y0)}% ${y0}%, ${50 + hw(y1)}% ${y1}%, ${50 - hw(y1)}% ${y1}%)`;
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : 2)) % 3;
    setActive(LAYERS[next]);
    document.getElementById(`layer-${product.id}-${LAYERS[next]}`)?.focus();
  };

  return (
    <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
      <div className="relative mx-auto aspect-square w-full max-w-[440px]" role="tablist" aria-label={t.product.pyramid} aria-orientation="vertical">
        {LAYERS.map((layer, i) => {
          const on = active === layer;
          return (
            <button
              key={layer}
              id={`layer-${product.id}-${layer}`}
              role="tab"
              aria-selected={on}
              aria-controls={`layer-panel-${product.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(layer)}
              onMouseEnter={() => setActive(layer)}
              onKeyDown={(e) => onKey(e, i)}
              className="group absolute inset-0 outline-none"
              style={{ clipPath: band(i) }}
            >
              <m.span
                aria-hidden
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: on ? 1 : 0.32 }}
                transition={{ duration: 0.6, ease: EASE.out }}
                style={{
                  background: `linear-gradient(180deg, ${accent} 0%, ${mixAlpha(accent, 0.55)} 100%)`,
                }}
              />
              <span aria-hidden className="absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,.18)_50%,transparent_70%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              <span
                className={`eyebrow absolute inset-x-0 text-center transition-colors duration-500 ${on ? "text-obsidian" : "text-ivory/80"}`}
                style={{ top: `${(i / 3) * 100 + (i === 0 ? 20 : 15)}%` }}
              >
                {label[layer]}
              </span>
            </button>
          );
        })}
      </div>

      <div id={`layer-panel-${product.id}`} role="tabpanel" aria-labelledby={`layer-${product.id}-${active}`} aria-live="polite" className="min-h-64">
        <AnimatePresence mode="wait">
          <m.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.55, ease: EASE.out }}
          >
            <p className="eyebrow text-bronze">
              {label[active]} · {t.product.notes}
            </p>
            <p className="mt-3 text-sm text-ivory/55">{desc[active]}</p>
            <ul className="mt-8 space-y-7">
              {product.notes[active].map((n, i) => (
                <m.li
                  key={n.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.6, ease: EASE.out }}
                >
                  <p className="font-display text-4xl">{l(n.name)}</p>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ivory/65">{l(n.description)}</p>
                </m.li>
              ))}
            </ul>
          </m.div>
        </AnimatePresence>
        <p className="mt-10 text-xs text-ivory/40">{t.product.pyramidHint}</p>
      </div>
    </div>
  );
}

function mixAlpha(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}
