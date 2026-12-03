import type { Localized } from "@/lib/i18n/config";

export type Bundle = {
  id: string;
  slug: string;
  name: Localized;
  description: Localized;
  /** Number of fragrances the customer selects. */
  slots: number;
  /** When true the set is pre-composed and no selection is needed. */
  fixed: boolean;
  /** Product ids in a fixed set. */
  items?: string[];
  price: { AED: number } & Partial<Record<string, number>>;
  shopifyHandle: string;
};

export const bundles: Bundle[] = [
  {
    id: "signature-duo",
    slug: "signature-duo",
    name: { en: "The Signature Duo", ar: "الثنائي المميّز" },
    description: {
      en: "Two fragrances of your choosing — one for the day, one for the evening.",
      ar: "عطران من اختيارك — واحد للنهار وآخر للمساء.",
    },
    slots: 2,
    fixed: false,
    price: { AED: 239 },
    shopifyHandle: "signature-duo",
  },
  {
    id: "signature-trio",
    slug: "signature-trio",
    name: { en: "The Signature Trio", ar: "الثلاثي المميّز" },
    description: {
      en: "Three fragrances to rotate with mood, moment and season.",
      ar: "ثلاثة عطور تتبدّل مع المزاج واللحظة والموسم.",
    },
    slots: 3,
    fixed: false,
    price: { AED: 329 },
    shopifyHandle: "signature-trio",
  },
  {
    id: "complete-collection",
    slug: "complete-collection",
    name: { en: "The Complete Collection", ar: "المجموعة الكاملة" },
    description: {
      en: "The five fragrances of Collection I, presented together.",
      ar: "عطور المجموعة الأولى الخمسة مجتمعة.",
    },
    slots: 5,
    fixed: true,
    items: ["crimson-amber", "imperial-woods", "golden-tobacco", "midnight-oud", "royal-velvet"],
    price: { AED: 599 },
    shopifyHandle: "complete-collection",
  },
];

export const getBundle = (id: string) => bundles.find((b) => b.id === id);
