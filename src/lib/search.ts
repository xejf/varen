import { allNotes, products, type Product } from "@/lib/data/products";
import en from "@/lib/i18n/dictionaries/en";
import ar from "@/lib/i18n/dictionaries/ar";

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[ً-ٰٟ]/g, "") // Arabic diacritics
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/^ال|\sال/g, " ")
    .trim();

function haystack(p: Product) {
  const fam = p.families.flatMap((f) => [en.families[f.id], ar.families[f.id]]);
  return norm(
    [
      p.name.en,
      p.name.ar,
      p.latinName,
      p.number,
      p.familyLabel.en,
      p.familyLabel.ar,
      p.character.en,
      p.character.ar,
      ...allNotes(p).flatMap((n) => [n.name.en, n.name.ar]),
      ...fam,
    ].join(" "),
  );
}

const index = products.map((p) => ({ p, h: haystack(p) }));

/** Lightweight client/server search across names, notes and families (EN + AR). */
export function searchProducts(query: string): Product[] {
  const q = norm(query);
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  return index
    .map(({ p, h }) => ({ p, score: terms.reduce((s, t) => s + (h.includes(t) ? (norm(p.name.en).includes(t) || norm(p.name.ar).includes(t) ? 3 : 1) : -100), 0) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.p);
}

export const searchSuggestions = { en: ["Oud", "Amber", "Vanilla", "Bergamot", "Sandalwood"], ar: ["العود", "العنبر", "الفانيليا", "البرغموت", "الصندل"] };
