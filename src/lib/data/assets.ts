/**
 * Photography registry.
 *
 * Every visual in the store is currently a code-rendered concept (see
 * components/art). When real photography is produced, drop the files in
 * /public/images/... and set `src` here — the matching ProductStage view
 * switches to an optimized next/image automatically. Prompts for every asset
 * live in docs/IMAGE_PROMPTS.md.
 */
import type { StageView } from "@/components/art/ProductStage";

export type PhotoAsset = { src: string | null; alt: { en: string; ar: string } };

type Key = `${string}:${StageView}`;

export const productPhotos: Partial<Record<Key, PhotoAsset>> = {
  // Example once available:
  // "midnight-oud:front": { src: "/images/products/midnight-oud-front.jpg", alt: { en: "Midnight Oud body cream", ar: "كريم عود منتصف الليل" } },
};

export const getProductPhoto = (productId: string, view: StageView) => {
  const a = productPhotos[`${productId}:${view}`];
  return a?.src ? a : null;
};
