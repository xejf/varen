/** Hairline icon set drawn to match the wordmark's thin strokes. */
type P = { className?: string; strokeWidth?: number };
const base = (sw = 1.1) => ({
  fill: "none",
  stroke: "currentColor",
  strokeWidth: sw,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: "false" as const,
});

export const BagIcon = ({ className, strokeWidth }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base(strokeWidth)}>
    <path d="M5 8h14l-1 12.5H6L5 8Z" />
    <path d="M9 10V6.5a3 3 0 0 1 6 0V10" />
  </svg>
);
export const SearchIcon = ({ className, strokeWidth }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base(strokeWidth)}>
    <circle cx="10.5" cy="10.5" r="6" />
    <path d="m15 15 5 5" />
  </svg>
);
export const UserIcon = ({ className, strokeWidth }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base(strokeWidth)}>
    <circle cx="12" cy="8.5" r="3.6" />
    <path d="M4.5 20.5c1.2-4 4-5.8 7.5-5.8s6.3 1.8 7.5 5.8" />
  </svg>
);
export const HeartIcon = ({ className, strokeWidth, filled }: P & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" className={className} {...base(strokeWidth)} fill={filled ? "currentColor" : "none"}>
    <path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" />
  </svg>
);
export const CloseIcon = ({ className, strokeWidth }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base(strokeWidth)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const MenuIcon = ({ className, strokeWidth }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base(strokeWidth)}>
    <path d="M3 9h18M3 15h12" />
  </svg>
);
export const PlusIcon = ({ className, strokeWidth }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base(strokeWidth)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const MinusIcon = ({ className, strokeWidth }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base(strokeWidth)}>
    <path d="M5 12h14" />
  </svg>
);
export const ArrowIcon = ({ className, strokeWidth }: P) => (
  <svg viewBox="0 0 24 24" className={`rtl:-scale-x-100 ${className ?? ""}`} {...base(strokeWidth)}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);
export const WhatsAppIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden focusable="false">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.08.8.82-3-.2-.31a8.2 8.2 0 1 1 6.96 3.84Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.97-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25 0-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3c-.22.25-.86.84-.86 2.04 0 1.2.88 2.37 1 2.53.12.17 1.73 2.64 4.2 3.7.58.25 1.04.4 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.17-.47-.29Z" />
  </svg>
);
export const HomeIcon = ({ className, strokeWidth }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base(strokeWidth)}>
    <path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4v-9.5Z" />
  </svg>
);
export const GridIcon = ({ className, strokeWidth }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base(strokeWidth)}>
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
  </svg>
);
/** Four-point sparkle — the scent finder. */
export const SparkIcon = ({ className, strokeWidth }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base(strokeWidth)}>
    <path d="M12 3.5c.6 4.4 2.6 6.9 7.5 8.5-4.9 1.6-6.9 4.1-7.5 8.5-.6-4.4-2.6-6.9-7.5-8.5 4.9-1.6 6.9-4.1 7.5-8.5Z" />
  </svg>
);
export const DropIcon = ({ className, strokeWidth }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base(strokeWidth)}>
    <path d="M12 3.5c3.2 4.2 5.5 7.4 5.5 10.3a5.5 5.5 0 0 1-11 0c0-2.9 2.3-6.1 5.5-10.3Z" />
  </svg>
);
export const WavesIcon = ({ className, strokeWidth }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base(strokeWidth)}>
    <path d="M7 20c-1.6-2 1.6-4-0-6s1.6-4 0-6 1.6-4 0-4" />
    <path d="M12 20c-1.6-2 1.6-4 0-6s1.6-4 0-6 1.6-4 0-4" />
    <path d="M17 20c-1.6-2 1.6-4 0-6s1.6-4 0-6 1.6-4 0-4" />
  </svg>
);
export const LayersIcon = ({ className, strokeWidth }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base(strokeWidth)}>
    <path d="m12 4 8.5 4.5L12 13 3.5 8.5 12 4Z" />
    <path d="m3.5 12.5 8.5 4.5 8.5-4.5" />
    <path d="m3.5 16.5 8.5 4.5 8.5-4.5" />
  </svg>
);
