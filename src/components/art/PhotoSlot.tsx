import Image from "next/image";
import { RevealImage } from "./RevealImage";

/**
 * A reserved place for campaign photography.
 *
 * Until a real photograph is registered (src/lib/data/assets.ts), the slot
 * renders as a quiet velvet (or white) plate with fine viewfinder corners, an
 * optional editorial mark (numeral / name) and the shot id — so the layout
 * reads as intentional, and the photographer knows exactly what goes where.
 */
export function PhotoSlot({
  src,
  alt,
  shot,
  tone = "light",
  tint,
  mark,
  sub,
  markColor,
  className,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  rounded = true,
  compact = false,
  immediate = false,
  focus,
}: {
  /** Real photograph, if one exists. */
  src?: string | null;
  alt?: string;
  /** Shot id from docs/IMAGE_PROMPTS.md, printed small on the placeholder. */
  shot: string;
  tone?: "dark" | "light";
  /** Optional colour glow (e.g. the jar colour) behind the mark. */
  tint?: string;
  /** Large editorial mark — usually a numeral like "04". */
  mark?: string;
  /** Small line under the mark — usually the Latin product name. */
  sub?: string;
  /** Colour of the mark (e.g. the jar colour). */
  markColor?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  rounded?: boolean;
  /** Thumbnail mode: no corners, no captions. */
  compact?: boolean;
  /** Play the reveal on load instead of on scroll (above-the-fold images). */
  immediate?: boolean;
  /** Object-position for the photograph (keeps the jar in frame when cropped). */
  focus?: string;
}) {
  const radius = rounded ? (compact ? "rounded-xl" : "rounded-[var(--radius-card)]") : "";

  if (src) {
    return (
      <div className={`relative overflow-hidden bg-linen ${radius} ${className ?? ""}`}>
        {compact ? (
          <Image src={src} alt={alt ?? ""} fill sizes={sizes} className="object-cover" style={focus ? { objectPosition: focus } : undefined} />
        ) : (
          <RevealImage src={src} alt={alt ?? ""} priority={priority} sizes={sizes} immediate={immediate || priority} focus={focus} />
        )}
      </div>
    );
  }

  const dark = tone === "dark";

  return (
    <div
      className={`@container relative overflow-hidden ${dark ? "velvet text-cream" : "bg-linen text-espresso"} ${radius} ${className ?? ""}`}
      role={alt ? "img" : undefined}
      aria-label={alt}
      aria-hidden={alt ? undefined : true}
    >
      {tint && (
        <div
          aria-hidden
          className="absolute inset-0 z-0 opacity-70"
          style={{ background: `radial-gradient(70% 55% at 50% 45%, ${tint}, transparent 70%)` }}
        />
      )}
      {!dark && (
        <>
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_70%_at_70%_15%,rgba(255,250,240,.95),transparent_70%)]" />
          {/* window-light shadow bars */}
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0_30%,rgba(120,90,60,.06)_30%_37%,transparent_37%_46%,rgba(120,90,60,.05)_46%_51%,transparent_51%)]" />
          {/* stone ledge */}
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[16%] bg-gradient-to-b from-linen-deep/70 to-linen-deep" />
        </>
      )}

      {/* viewfinder corners */}
      {!compact && (
      <span aria-hidden className={`pointer-events-none absolute inset-[7%] z-[2] ${dark ? "text-sand/45" : "text-bronze/35"}`}>
        <Corner className="start-0 top-0" />
        <Corner className="end-0 top-0 rotate-90 rtl:-rotate-90" />
        <Corner className="bottom-0 end-0 rotate-180" />
        <Corner className="bottom-0 start-0 -rotate-90 rtl:rotate-90" />
      </span>
      )}

      {(mark || sub) && (
        <div aria-hidden className="absolute inset-0 z-[2] flex flex-col items-center justify-center text-center" dir="ltr">
          {mark && (
            <span
              style={markColor ? { color: markColor } : undefined}
              className={`font-display ${mark.length > 3 ? "text-[clamp(1.25rem,14cqi,7rem)] tracking-[0.12em] not-italic" : "text-[clamp(1.25rem,30cqi,9rem)] italic"} leading-none ${dark ? "text-cream/85" : "text-espresso/80"}`}
            >
              {mark}
            </span>
          )}
          {sub && !compact && <span className={`tracking-brand mt-4 text-[10px] uppercase ${dark ? "text-sand/80" : "text-bronze"}`}>{sub}</span>}
        </div>
      )}

      {!compact && shot && (
      <span
        aria-hidden
        dir="ltr"
        className={`absolute bottom-[calc(7%+0.75rem)] start-1/2 z-[2] -translate-x-1/2 whitespace-nowrap text-[9px] tracking-[0.3em] uppercase rtl:translate-x-1/2 ${dark ? "text-cream/35" : "text-espresso/35"}`}
      >
        {shot}
      </span>
      )}
    </div>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`absolute size-4 ${className}`} fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M0.5 12V0.5H12" />
    </svg>
  );
}
