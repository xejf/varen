/**
 * Photography registry.
 *
 * The store ships with elegant photo placeholders (components/art/PhotoSlot)
 * until campaign photography exists. Drop files in /public/images/... and set
 * `src` here — every slot with a matching id switches to an optimized
 * next/image automatically. Shot briefs for every id live in
 * docs/IMAGE_PROMPTS.md.
 */
import type { Localized } from "@/lib/i18n/config";

export type StageView = "front" | "arch" | "lid" | "texture";

export type PhotoAsset = { src: string | null; alt: Localized };

/** Product shots, keyed `${productId}:${view}` (e.g. "midnight-oud:front"). */
export const productPhotos: Partial<Record<`${string}:${StageView}`, PhotoAsset>> = {
  // "midnight-oud:front": { src: "/images/products/midnight-oud-front.jpg", alt: { en: "Midnight Oud body cream", ar: "كريم عود منتصف الليل" } },
  // Cut from the founder's collection mockup (VAREN jar only, no other brands).
  "sovereign:front": { src: "/images/products/sovereign-front.jpg", alt: { en: "Sovereign fragrance body cream jar with pineapple", ar: "علبة كريم الجسم سوڤرين مع الأناناس" } },
  "homme:front": { src: "/images/products/homme-front.jpg", alt: { en: "Homme fragrance body cream jar with iris", ar: "علبة كريم الجسم أوم مع زهرة السوسن" } },
  "with-you:front": { src: "/images/products/with-you-front.jpg", alt: { en: "With You fragrance body cream jar with chestnuts and vanilla", ar: "علبة كريم الجسم معك مع الكستناء والفانيليا" } },
  "alpine:front": { src: "/images/products/alpine-front.jpg", alt: { en: "Alpine fragrance body cream jar with snowy mountains", ar: "علبة كريم الجسم ألبين مع جبال مثلجة" } },
};

/** Editorial / campaign shots, keyed by the ids in docs/IMAGE_PROMPTS.md. */
export type EditorialId =
  | "hero-campaign"
  | "art-cream"
  | "art-materials"
  | "art-trail"
  | "ritual-1"
  | "ritual-2"
  | "ritual-3"
  | "story-lineup"
  | "story-texture"
  | "discovery";

export const editorialPhotos: Partial<Record<EditorialId, PhotoAsset>> = {
  // "hero-campaign": { src: "/images/campaign/hero.jpg", alt: { en: "…", ar: "…" } },
};

export const getProductPhoto = (productId: string, view: StageView) => {
  const a = productPhotos[`${productId}:${view}`];
  return a?.src ? a : null;
};

export const getEditorialPhoto = (id: EditorialId) => {
  const a = editorialPhotos[id];
  return a?.src ? a : null;
};

/** Ingredient photographs for scent-note tiles, keyed by note id (e.g. "saffron"). */
export const notePhotos: Partial<Record<string, string>> = {
  // saffron: "/images/notes/saffron.jpg",
};
