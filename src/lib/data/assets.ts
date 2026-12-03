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
  // front: jar cut from the founder's product cards; arch/texture: founder's campaign photography.
  "sovereign:front": { src: "/images/products/sovereign-front.jpg", alt: { en: "Sovereign fragrance body cream jar", ar: "علبة كريم الجسم سوڤرين" } },
  "sovereign:arch": { src: "/images/campaign/sovereign-ritual.jpg", alt: { en: "A man applying Sovereign body cream", ar: "رجل يضع كريم الجسم سوڤرين" } },
  "sovereign:texture": { src: "/images/campaign/sovereign-ritual.jpg", alt: { en: "A man applying Sovereign body cream", ar: "رجل يضع كريم الجسم سوڤرين" } },
  "homme:front": { src: "/images/products/homme-front.jpg", alt: { en: "Homme fragrance body cream jar", ar: "علبة كريم الجسم أوم" } },
  "homme:arch": { src: "/images/campaign/homme-falcon.jpg", alt: { en: "Homme body cream beside a falcon", ar: "كريم الجسم أوم بجانب صقر" } },
  "homme:texture": { src: "/images/campaign/homme-ritual.jpg", alt: { en: "A man applying Homme body cream", ar: "رجل يضع كريم الجسم أوم" } },
  "with-you:front": { src: "/images/products/with-you-front.jpg", alt: { en: "With You fragrance body cream jar", ar: "علبة كريم الجسم معك" } },
  "with-you:arch": { src: "/images/campaign/with-you-leopard.jpg", alt: { en: "With You body cream beside a leopard at dusk", ar: "كريم الجسم معك بجانب نمر عند الغروب" } },
  "with-you:texture": { src: "/images/campaign/with-you-leopard.jpg", alt: { en: "With You body cream beside a leopard at dusk", ar: "كريم الجسم معك بجانب نمر عند الغروب" } },
  "alpine:front": { src: "/images/products/alpine-front.jpg", alt: { en: "Alpine fragrance body cream jar", ar: "علبة كريم الجسم ألبين" } },
  "alpine:arch": { src: "/images/campaign/alpine-wolf.jpg", alt: { en: "Alpine body cream on a snowy summit beside a wolf", ar: "كريم الجسم ألبين على قمة مثلجة بجانب ذئب" } },
  "alpine:texture": { src: "/images/campaign/alpine-wolf.jpg", alt: { en: "Alpine body cream on a snowy summit beside a wolf", ar: "كريم الجسم ألبين على قمة مثلجة بجانب ذئب" } },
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
  | "ingredients-banner"
  | "art-trail"
  | "wolf-banner"
  | "falcon-banner";

export const editorialPhotos: Partial<Record<EditorialId, PhotoAsset>> = {
  "falcon-banner": { src: "/images/campaign/banner-falcon.jpg", alt: { en: "Homme beside a falcon", ar: "أوم بجانب صقر" } },
  "wolf-banner": { src: "/images/campaign/banner-wolf.jpg", alt: { en: "Alpine on a snowy summit beside a wolf", ar: "ألبين على قمة مثلجة بجانب ذئب" } },
  "art-trail": { src: "/images/campaign/alpine-wolf.jpg", alt: { en: "Alpine on a snowy summit beside a wolf", ar: "ألبين على قمة مثلجة بجانب ذئب" } },
  "hero-campaign": { src: "/images/campaign/lineup-wide.jpg", alt: { en: "The four VAREN fragrance body creams", ar: "كريمات الجسم المعطّرة الأربعة من ڤارين" } },
  "hero-mobile": { src: "/images/campaign/lineup-grid.jpg", alt: { en: "The four VAREN fragrance body creams", ar: "كريمات الجسم المعطّرة الأربعة من ڤارين" } },
  "art-cream": { src: "/images/campaign/homme-ritual.jpg", alt: { en: "A man applying Homme body cream to his neck", ar: "رجل يضع كريم الجسم أوم على رقبته" } },
  "art-materials": { src: "/images/campaign/with-you-leopard.jpg", alt: { en: "With You beside a leopard, with vanilla and chestnuts", ar: "معك بجانب نمر مع الفانيليا والكستناء" } },
  "ritual-1": { src: "/images/campaign/sovereign-ritual.jpg", alt: { en: "A man in a bathrobe applying Sovereign", ar: "رجل برداء الحمام يضع سوڤرين" } },
  "ritual-2": { src: "/images/campaign/homme-falcon.jpg", alt: { en: "Homme beside a falcon", ar: "أوم بجانب صقر" } },
  "ritual-3": { src: "/images/campaign/homme-ritual.jpg", alt: { en: "A man applying Homme", ar: "رجل يضع أوم" } },
  "story-lineup": { src: "/images/campaign/homme-falcon.jpg", alt: { en: "Homme beside a falcon", ar: "أوم بجانب صقر" } },
  "story-texture": { src: "/images/campaign/alpine-wolf.jpg", alt: { en: "Alpine on a snowy summit beside a wolf", ar: "ألبين على قمة مثلجة بجانب ذئب" } },
  "shop-banner": { src: "/images/campaign/lineup-wide.jpg", alt: { en: "The four VAREN fragrance body creams", ar: "كريمات الجسم المعطّرة الأربعة من ڤارين" } },
  "ingredients-banner": { src: "/images/campaign/banner-leopard.jpg", alt: { en: "With You beside a leopard at dusk", ar: "معك بجانب نمر عند الغروب" } },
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
