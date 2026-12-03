import en, { type Dictionary } from "./dictionaries/en";
import ar from "./dictionaries/ar";
import type { Locale } from "./config";

const dictionaries: Record<Locale, Dictionary> = { en, ar };
export const getDictionary = (l: Locale) => dictionaries[l];
export type { Dictionary };

/** Tiny interpolation: fmt("Hello {name}", { name: "x" }) */
export const fmt = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
