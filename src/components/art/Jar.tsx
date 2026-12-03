import { useId } from "react";
import type { Packaging } from "@/lib/data/products";

/**
 * Concept render of the VAREN 200 ml body cream jar.
 *
 * One parametric drawing keeps proportions, lighting and branding identical
 * across all five fragrances — only the packaging colours change. Replace with
 * photography by adding files to the asset registry (src/lib/data/assets.ts).
 */

const METALS: Record<Packaging["metal"], [string, string, string, string, string]> = {
  //          deep       mid        highlight  mid-dark   edge
  bronze: ["#3a2c1d", "#9c8160", "#ead8b4", "#7a6246", "#241a10"],
  silver: ["#2b2d30", "#9a9ea4", "#f1f3f5", "#6f7379", "#18191b"],
  gold: ["#3b2c12", "#a3824a", "#efd8a0", "#7d6236", "#21180a"],
  champagne: ["#463a28", "#bca783", "#f6ead0", "#8f7b5a", "#2a2218"],
};

export function Jar({
  packaging,
  label,
  number,
  className,
  reflection = false,
  lidOnly = false,
  title,
  style,
}: {
  style?: React.CSSProperties;
  packaging: Packaging;
  label: string;
  number?: string;
  className?: string;
  /** Draws a soft floor reflection (for dark polished surfaces). */
  reflection?: boolean;
  /** Top-down hero of the embossed lid. */
  lidOnly?: boolean;
  title?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (s: string) => `${s}-${uid}`;
  const [m0, m1, m2, m3, m4] = METALS[packaging.metal];
  const { body, bodyShade, ink } = packaging;

  // geometry
  const cx = 200;
  const rx = 128;
  const ry = 26;
  const lidTop = 118;
  const lidBottom = 196;
  const bodyBottom = 372;

  if (lidOnly) {
    return (
      <svg viewBox="0 0 400 400" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={!title}>
        <defs>
          <radialGradient id={id("lt")} cx="38%" cy="32%" r="80%">
            <stop offset="0" stopColor={m2} />
            <stop offset="0.35" stopColor={m1} />
            <stop offset="0.8" stopColor={m3} />
            <stop offset="1" stopColor={m0} />
          </radialGradient>
          <filter id={id("br")} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9 0.004" numOctaves="2" seed="4" />
            <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.18 0" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
        <circle cx="200" cy="200" r="176" fill={`url(#${id("lt")})`} />
        <g transform="rotate(-25 200 200)">
          <circle cx="200" cy="200" r="176" fill="#fff" filter={`url(#${id("br")})`} />
        </g>
        <circle cx="200" cy="200" r="174" fill="none" stroke={m4} strokeOpacity=".5" strokeWidth="3" />
        <circle cx="200" cy="200" r="150" fill="none" stroke={m2} strokeOpacity=".25" strokeWidth=".8" />
        <g transform="translate(200 200) scale(.36) translate(-260 -50)">
          <g opacity=".55" transform="translate(1.6 1.6)" fill={m4}>
            <LidMark />
          </g>
          <g opacity=".7" transform="translate(-1 -1)" fill={m2}>
            <LidMark />
          </g>
          <g fill={m1}>
            <LidMark />
          </g>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 470"
      className={className}
      style={style}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={!title}
    >
      <defs>
        {/* body: cylindrical shading, light from upper-left */}
        <linearGradient id={id("body")} x1="0" x2="1">
          <stop offset="0" stopColor={bodyShade} />
          <stop offset="0.12" stopColor={body} />
          <stop offset="0.3" stopColor={mix(body, "#ffffff", 0.14)} />
          <stop offset="0.42" stopColor={body} />
          <stop offset="0.78" stopColor={mix(body, bodyShade, 0.55)} />
          <stop offset="1" stopColor={bodyShade} />
        </linearGradient>
        <linearGradient id={id("bodyV")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".35" />
          <stop offset="0.18" stopColor="#000" stopOpacity="0" />
          <stop offset="0.85" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".35" />
        </linearGradient>
        <linearGradient id={id("spec")} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity=".22" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        {/* lid: brushed metal side */}
        <linearGradient id={id("lid")} x1="0" x2="1">
          <stop offset="0" stopColor={m4} />
          <stop offset="0.07" stopColor={m0} />
          <stop offset="0.2" stopColor={m1} />
          <stop offset="0.3" stopColor={m2} />
          <stop offset="0.37" stopColor={m1} />
          <stop offset="0.6" stopColor={m3} />
          <stop offset="0.82" stopColor={m1} />
          <stop offset="0.93" stopColor={m0} />
          <stop offset="1" stopColor={m4} />
        </linearGradient>
        <radialGradient id={id("lidTop")} cx="35%" cy="25%" r="85%">
          <stop offset="0" stopColor={m2} />
          <stop offset="0.4" stopColor={m1} />
          <stop offset="1" stopColor={m3} />
        </radialGradient>
        <filter id={id("brush")} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.004 1.2" numOctaves="2" seed="7" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.22 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <filter id={id("soft")} x="-30%" y="-100%" width="160%" height="300%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id={id("matte")} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="3" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.06 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <linearGradient id={id("refl")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".22" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={id("reflMask")}>
          <rect x="0" y={bodyBottom} width="400" height="100" fill={`url(#${id("refl")})`} />
        </mask>
        <clipPath id={id("bodyClip")}>
          <path d={`M${cx - rx} ${lidBottom} L${cx - rx} ${bodyBottom} A${rx} ${ry} 0 0 0 ${cx + rx} ${bodyBottom} L${cx + rx} ${lidBottom} Z`} />
        </clipPath>
      </defs>

      {/* contact shadow */}
      <ellipse cx={cx} cy={bodyBottom + 18} rx={rx + 34} ry={20} fill="#000" opacity=".55" filter={`url(#${id("soft")})`} />
      <ellipse cx={cx} cy={bodyBottom + 6} rx={rx + 2} ry={ry - 4} fill="#000" opacity=".5" />

      {/* reflection */}
      {reflection && (
        <g mask={`url(#${id("reflMask")})`} opacity=".7">
          <g transform={`translate(0 ${bodyBottom * 2 + 2}) scale(1 -1)`}>
            <path
              d={`M${cx - rx} ${lidBottom} L${cx - rx} ${bodyBottom} A${rx} ${ry} 0 0 0 ${cx + rx} ${bodyBottom} L${cx + rx} ${lidBottom} Z`}
              fill={`url(#${id("body")})`}
            />
          </g>
        </g>
      )}

      {/* body */}
      <g clipPath={`url(#${id("bodyClip")})`}>
        <rect x={cx - rx} y={lidBottom - 10} width={rx * 2} height={bodyBottom - lidBottom + 40} fill={`url(#${id("body")})`} />
        <rect x={cx - rx} y={lidBottom - 10} width={rx * 2} height={bodyBottom - lidBottom + 40} fill={`url(#${id("bodyV")})`} />
        <rect x={cx - rx} y={lidBottom - 10} width={rx * 2} height={bodyBottom - lidBottom + 40} fill="#fff" filter={`url(#${id("matte")})`} />
        {/* soft specular strip */}
        <rect x={cx - rx * 0.62} y={lidBottom} width={rx * 0.22} height={bodyBottom - lidBottom + 30} fill={`url(#${id("spec")})`} />
        {/* rim light right */}
        <rect x={cx + rx - 6} y={lidBottom} width={6} height={bodyBottom - lidBottom + 30} fill={`url(#${id("spec")})`} opacity=".6" />

        {/* printed label */}
        <g fill={ink} style={{ direction: "ltr" }}>
          <g transform={`translate(${cx} ${lidBottom + 62}) scale(.2) translate(-260 -50)`}>
            <WordmarkPaths />
          </g>
          <rect x={cx - 22} y={lidBottom + 92} width={44} height={0.8} opacity=".7" />
          <text
            x={cx}
            y={lidBottom + 118}
            textAnchor="middle"
            fontFamily="var(--font-body), Helvetica, Arial, sans-serif"
            fontSize="9.5"
            letterSpacing="3.4"
            fontWeight={500}
          >
            {label}
          </text>
          <text
            x={cx}
            y={lidBottom + 136}
            textAnchor="middle"
            fontFamily="var(--font-body), Helvetica, Arial, sans-serif"
            fontSize="6.2"
            letterSpacing="2.6"
            opacity=".75"
          >
            FRAGRANCE BODY CREAM
          </text>
          <text
            x={cx}
            y={bodyBottom - 16}
            textAnchor="middle"
            fontFamily="var(--font-body), Helvetica, Arial, sans-serif"
            fontSize="6"
            letterSpacing="2.4"
            opacity=".6"
          >
            {number ? `N° ${number}  ·  ` : ""}200 ML  ·  6.7 FL.OZ.
          </text>
        </g>
      </g>

      {/* shoulder shadow under the lid */}
      <ellipse cx={cx} cy={lidBottom + 2} rx={rx} ry={ry} fill="#000" opacity=".45" />

      {/* lid side */}
      <path
        d={`M${cx - rx - 3} ${lidTop} L${cx - rx - 3} ${lidBottom} A${rx + 3} ${ry + 1} 0 0 0 ${cx + rx + 3} ${lidBottom} L${cx + rx + 3} ${lidTop} Z`}
        fill={`url(#${id("lid")})`}
      />
      <path
        d={`M${cx - rx - 3} ${lidTop} L${cx - rx - 3} ${lidBottom} A${rx + 3} ${ry + 1} 0 0 0 ${cx + rx + 3} ${lidBottom} L${cx + rx + 3} ${lidTop} Z`}
        fill="#fff"
        filter={`url(#${id("brush")})`}
      />
      {/* lid lower bevel */}
      <path
        d={`M${cx - rx - 3} ${lidBottom - 4} A${rx + 3} ${ry + 1} 0 0 0 ${cx + rx + 3} ${lidBottom - 4}`}
        fill="none"
        stroke={m2}
        strokeOpacity=".45"
        strokeWidth="1.2"
      />
      {/* lid top */}
      <ellipse cx={cx} cy={lidTop} rx={rx + 3} ry={ry + 1} fill={`url(#${id("lidTop")})`} />
      <ellipse cx={cx} cy={lidTop} rx={rx + 3} ry={ry + 1} fill="#fff" filter={`url(#${id("brush")})`} opacity=".7" />
      <ellipse cx={cx} cy={lidTop} rx={rx + 2} ry={ry} fill="none" stroke={m2} strokeOpacity=".8" strokeWidth="1.4" />
      <ellipse cx={cx} cy={lidTop} rx={rx - 14} ry={ry - 3.2} fill="none" stroke={m4} strokeOpacity=".25" strokeWidth=".8" />
      {/* embossed mark on lid top (foreshortened) */}
      <g transform={`translate(${cx} ${lidTop}) scale(.17 .036) translate(-260 -50)`}>
        <g transform="translate(0 -40)" fill={m2} opacity=".9">
          <WordmarkPaths />
        </g>
        <g transform="translate(0 40)" fill={m4} opacity=".55">
          <WordmarkPaths />
        </g>
        <g fill={m1}>
          <WordmarkPaths />
        </g>
      </g>
    </svg>
  );
}

function LidMark() {
  return <WordmarkPaths />;
}

/** Wordmark geometry reused inside renders (kept in sync with brand/Wordmark). */
function WordmarkPaths() {
  return (
    <>
      <g transform="translate(6 0)">
        <polygon points="1,0 12,0 37.5,100 33.5,100" />
        <polygon points="67.5,0 70,0 36.5,100 34,100" />
        <rect x="-6" y="0" width="24" height="1.6" />
        <rect x="58" y="0" width="20" height="1.6" />
      </g>
      <g transform="translate(120 0)">
        <polygon points="0,100 2.5,100 37,0 34.5,0" />
        <polygon points="33,0 38,0 72,100 62,100" />
        <rect x="-6" y="98.4" width="16" height="1.6" />
        <rect x="55" y="98.4" width="24" height="1.6" />
        <polygon points="36,58 40,62 36,66 32,62" />
      </g>
      <g transform="translate(238 0)">
        <rect x="0" y="0" width="10" height="100" />
        <path fillRule="evenodd" d="M10 0 H33 C52 0 60 11 60 26 C60 41 52 52 33 52 H10 Z M10 2.6 H31 C44 2.6 50 12 50 26 C50 40 44 49.4 31 49.4 H10 Z" />
        <polygon points="28,50 38,50 70,100 60,100" />
        <rect x="-6" y="0" width="16" height="1.6" />
        <rect x="-6" y="98.4" width="24" height="1.6" />
        <rect x="53" y="98.4" width="24" height="1.6" />
      </g>
      <g transform="translate(352 0)">
        <rect x="0" y="0" width="10" height="100" />
        <rect x="0" y="0" width="54" height="2.6" />
        <rect x="0" y="48.7" width="42" height="2.6" />
        <rect x="0" y="97.4" width="58" height="2.6" />
        <rect x="51.6" y="0" width="2.4" height="14" />
        <rect x="39.6" y="42" width="2.4" height="16" />
        <rect x="55.6" y="84" width="2.4" height="16" />
      </g>
      <g transform="translate(454 0)">
        <rect x="0" y="0" width="2.5" height="100" />
        <polygon points="0,0 10,0 66,100 56,100" />
        <rect x="63.5" y="0" width="2.5" height="100" />
        <rect x="-6" y="0" width="16" height="1.6" />
        <rect x="54" y="0" width="22" height="1.6" />
      </g>
    </>
  );
}

/** Mix two hex colours. */
function mix(a: string, b: string, t: number) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (p: number, s: number) => (p >> s) & 255;
  const r = Math.round(ch(pa, 16) + (ch(pb, 16) - ch(pa, 16)) * t);
  const g = Math.round(ch(pa, 8) + (ch(pb, 8) - ch(pa, 8)) * t);
  const bl = Math.round(ch(pa, 0) + (ch(pb, 0) - ch(pa, 0)) * t);
  return `#${((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1)}`;
}
