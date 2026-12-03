/**
 * VAREN wordmark — custom drawn high-contrast capitals with generous spacing.
 * Signature detail: the A carries no crossbar; a small lozenge sits in its place.
 * Drawn as geometry (not a font) so it renders identically in every locale.
 */
export function Wordmark({
  className,
  title = "VAREN",
  decorative = false,
}: {
  className?: string;
  title?: string;
  decorative?: boolean;
}) {
  return (
    <svg
      viewBox="-10 -6 540 112"
      className={className}
      fill="currentColor"
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : title}
      // The mark is a logotype: never mirror it in RTL.
      style={{ direction: "ltr" }}
    >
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
        <path
          fillRule="evenodd"
          d="M10 0 H33 C52 0 60 11 60 26 C60 41 52 52 33 52 H10 Z M10 2.6 H31 C44 2.6 50 12 50 26 C50 40 44 49.4 31 49.4 H10 Z"
        />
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
        <rect x="-6" y="0" width="6" height="1.6" />
        <rect x="-6" y="98.4" width="6" height="1.6" />
      </g>
      <g transform="translate(454 0)">
        <rect x="0" y="0" width="2.5" height="100" />
        <polygon points="0,0 10,0 66,100 56,100" />
        <rect x="63.5" y="0" width="2.5" height="100" />
        <rect x="-6" y="0" width="16" height="1.6" />
        <rect x="54" y="0" width="22" height="1.6" />
        <rect x="-6" y="98.4" width="15" height="1.6" />
      </g>
    </svg>
  );
}

/** Monogram: the lozenge-A, used for favicons and small marks. */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="-8 -6 88 112" className={className} fill="currentColor" aria-hidden>
      <polygon points="0,100 2.5,100 37,0 34.5,0" />
      <polygon points="33,0 38,0 72,100 62,100" />
      <rect x="-6" y="98.4" width="16" height="1.6" />
      <rect x="55" y="98.4" width="24" height="1.6" />
      <polygon points="36,58 40,62 36,66 32,62" />
    </svg>
  );
}
