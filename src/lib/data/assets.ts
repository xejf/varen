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

/** Product shots, keyed `${productId}:${view}` (e.g. "sovereign:front"). */
export const productPhotos: Partial<Record<`${string}:${StageView}`, PhotoAsset>> = {
  // Cut from the founder's product cards: VAREN jar and ingredients only, no other brands.
  "sovereign:front": { src: "/images/products/sovereign-front.jpg", alt: { en: "Sovereign fragrance body cream jar", ar: "علبة كريم الجسم سوڤرين" } },
  "sovereign:arch": { src: "/images/products/sovereign-detail.jpg", alt: { en: "Sovereign ingredients", ar: "مكوّنات سوڤرين" } },
  "sovereign:texture": { src: "/images/products/sovereign-detail.jpg", alt: { en: "Sovereign ingredients", ar: "مكوّنات سوڤرين" } },
  "homme:front": { src: "/images/products/homme-front.jpg", alt: { en: "Homme fragrance body cream jar", ar: "علبة كريم الجسم أوم" } },
  "homme:arch": { src: "/images/products/homme-detail.jpg", alt: { en: "Homme ingredients", ar: "مكوّنات أوم" } },
  "homme:texture": { src: "/images/products/homme-detail.jpg", alt: { en: "Homme ingredients", ar: "مكوّنات أوم" } },
  "with-you:front": { src: "/images/products/with-you-front.jpg", alt: { en: "With You fragrance body cream jar", ar: "علبة كريم الجسم معك" } },
  "with-you:arch": { src: "/images/products/with-you-detail.jpg", alt: { en: "With You ingredients", ar: "مكوّنات معك" } },
  "with-you:texture": { src: "/images/products/with-you-detail.jpg", alt: { en: "With You ingredients", ar: "مكوّنات معك" } },
  "alpine:front": { src: "/images/products/alpine-front.jpg", alt: { en: "Alpine fragrance body cream jar", ar: "علبة كريم الجسم ألبين" } },
  "alpine:arch": { src: "/images/products/alpine-detail.jpg", alt: { en: "Alpine ingredients", ar: "مكوّنات ألبين" } },
  "alpine:texture": { src: "/images/products/alpine-detail.jpg", alt: { en: "Alpine ingredients", ar: "مكوّنات ألبين" } },
  // "midnight-oud:front": { src: "/images/products/midnight-oud-front.jpg", alt: { en: "Midnight Oud body cream", ar: "كريم عود منتصف الليل" } },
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
  | "discovery"
  | "hero-mobile"
  | "shop-banner"
  | "ingredients-banner";

export const editorialPhotos: Partial<Record<EditorialId, PhotoAsset>> = {
  "hero-campaign": { src: "/images/campaign/lineup-wide.jpg", alt: { en: "The four VAREN fragrance body creams", ar: "كريمات الجسم المعطّرة الأربعة من ڤارين" } },
  "hero-mobile": { src: "/images/campaign/lineup-grid.jpg", alt: { en: "The four VAREN fragrance body creams", ar: "كريمات الجسم المعطّرة الأربعة من ڤارين" } },
  "art-cream": { src: "/images/products/with-you-detail.jpg", alt: { en: "Vanilla flower and chestnuts", ar: "زهرة الفانيليا والكستناء" } },
  "art-materials": { src: "/images/campaign/ingredients.jpg", alt: { en: "The raw materials of the collection", ar: "المكوّنات الخام للمجموعة" } },
  "ritual-1": { src: "/images/products/sovereign-detail.jpg", alt: { en: "Pineapple and bergamot", ar: "الأناناس والبرغموت" } },
  "ritual-2": { src: "/images/campaign/lineup-grid.jpg", alt: { en: "The four VAREN jars", ar: "علب ڤارين الأربع" } },
  "ritual-3": { src: "/images/products/alpine-detail.jpg", alt: { en: "Bergamot before snowy mountains", ar: "البرغموت أمام جبال مثلجة" } },
  "story-lineup": { src: "/images/products/homme-front.jpg", alt: { en: "Homme fragrance body cream", ar: "كريم الجسم أوم" } },
  "story-texture": { src: "/images/products/homme-detail.jpg", alt: { en: "Iris flower", ar: "زهرة السوسن" } },
  "shop-banner": { src: "/images/campaign/lineup-wide.jpg", alt: { en: "The four VAREN fragrance body creams", ar: "كريمات الجسم المعطّرة الأربعة من ڤارين" } },
  "ingredients-banner": { src: "/images/campaign/ingredients-wide.jpg", alt: { en: "Ingredients of the four fragrances", ar: "مكوّنات العطور الأربعة" } },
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
  "bergamot": "/images/notes/bergamot.jpg",
  "cedarwood": "/images/notes/cedarwood.jpg",
  "chestnut": "/images/notes/chestnut.jpg",
  "green-tea": "/images/notes/green-tea.jpg",
  "iris": "/images/notes/iris.jpg",
  "musk": "/images/notes/musk.jpg",
  "pineapple": "/images/notes/pineapple.jpg",
  "spices": "/images/notes/spices.jpg",
  "tonka": "/images/notes/tonka.jpg",
  "vanilla": "/images/notes/vanilla.jpg",
  "woods": "/images/notes/woods.jpg",
};
