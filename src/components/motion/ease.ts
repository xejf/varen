/** Motion language — calm, physical, Apple-like. See DESIGN.md §Motion. */
export const EASE = {
  /** Default: smooth deceleration */
  out: [0.16, 1, 0.3, 1] as const,
  /** Apple's standard curve */
  apple: [0.25, 0.1, 0.25, 1] as const,
  /** Symmetric for cross-fades and drawers */
  inOut: [0.65, 0, 0.35, 1] as const,
};

export const SPRING = {
  soft: { type: "spring" as const, stiffness: 120, damping: 24, mass: 1 },
  snappy: { type: "spring" as const, stiffness: 380, damping: 36 },
  drawer: { type: "spring" as const, stiffness: 260, damping: 34, mass: 0.9 },
};

export const DUR = { fast: 0.35, base: 0.8, slow: 1.2, cinematic: 1.8 };
