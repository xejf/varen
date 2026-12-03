import { products, type FamilyId, type Occasion, type Personality, type Product } from "@/lib/data/products";

export type Temperature = "fresh" | "balanced" | "warm";
export type Intensity = "subtle" | "moderate" | "intense";

export type Answers = {
  family?: FamilyId;
  personality?: Personality;
  occasion?: Occasion;
  temperature?: Temperature;
  intensity?: Intensity;
};

const TEMP: Record<Temperature, number> = { fresh: -0.8, balanced: 0, warm: 0.85 };
const INT: Record<Intensity, number> = { subtle: 0.4, moderate: 0.65, intense: 1 };

export type Reason = "family" | "temperature" | "intensity" | "personality" | "occasion";

/** Transparent, deterministic scoring — no randomness, explainable results. */
export function recommend(a: Answers): { product: Product; score: number; reasons: Reason[] }[] {
  return products
    .map((p) => {
      const reasons: Reason[] = [];
      let score = 0;
      if (a.family) {
        const w = p.families.find((f) => f.id === a.family)?.weight ?? 0;
        score += w * 3;
        if (w >= 2) reasons.push("family");
      }
      if (a.temperature) {
        const d = Math.abs(p.temperature - TEMP[a.temperature]);
        score += (2 - d) * 2;
        if (d < 0.55) reasons.push("temperature");
      }
      if (a.intensity) {
        const d = Math.abs(p.intensity - INT[a.intensity]);
        score += (1 - d) * 4;
        if (d < 0.2) reasons.push("intensity");
      }
      if (a.personality && p.personalities.includes(a.personality)) {
        score += p.personalities[0] === a.personality ? 3 : 2;
        reasons.push("personality");
      }
      if (a.occasion && p.occasions.includes(a.occasion)) {
        score += 2;
        reasons.push("occasion");
      }
      return { product: p, score, reasons };
    })
    .sort((x, y) => y.score - x.score || x.product.number.localeCompare(y.product.number));
}
