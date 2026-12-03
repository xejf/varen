/**
 * Store configuration — everything that depends on supplier / business
 * decisions lives here and is deliberately marked `pending` until confirmed.
 * The UI never invents values for anything set to null.
 */
import type { Localized } from "@/lib/i18n/config";

export type CurrencyCode = "AED" | "SAR" | "KWD" | "QAR" | "BHD" | "OMR";

export const currencies: Record<
  CurrencyCode,
  { code: CurrencyCode; label: Localized; decimals: number; enabled: boolean }
> = {
  AED: { code: "AED", label: { en: "UAE Dirham", ar: "درهم إماراتي" }, decimals: 0, enabled: true },
  // Enable once per-market prices are confirmed (add `price.SAR` etc. on each product/bundle).
  SAR: { code: "SAR", label: { en: "Saudi Riyal", ar: "ريال سعودي" }, decimals: 0, enabled: false },
  KWD: { code: "KWD", label: { en: "Kuwaiti Dinar", ar: "دينار كويتي" }, decimals: 3, enabled: false },
  QAR: { code: "QAR", label: { en: "Qatari Riyal", ar: "ريال قطري" }, decimals: 0, enabled: false },
  BHD: { code: "BHD", label: { en: "Bahraini Dinar", ar: "دينار بحريني" }, decimals: 3, enabled: false },
  OMR: { code: "OMR", label: { en: "Omani Rial", ar: "ريال عماني" }, decimals: 3, enabled: false },
};

export const defaultCurrency: CurrencyCode = "AED";

export type ShippingZone = {
  id: string;
  name: Localized;
  countries: string[];
  /** null = pending supplier confirmation */
  rate: number | null;
  freeOver: number | null;
  estimate: Localized | null;
};

export const shippingZones: ShippingZone[] = [
  { id: "uae", name: { en: "United Arab Emirates", ar: "الإمارات العربية المتحدة" }, countries: ["AE"], rate: null, freeOver: null, estimate: null },
  { id: "ksa", name: { en: "Saudi Arabia", ar: "المملكة العربية السعودية" }, countries: ["SA"], rate: null, freeOver: null, estimate: null },
  { id: "gcc", name: { en: "Kuwait, Qatar, Bahrain, Oman", ar: "الكويت، قطر، البحرين، عُمان" }, countries: ["KW", "QA", "BH", "OM"], rate: null, freeOver: null, estimate: null },
];

export const policies = {
  /** VAT handling — confirm with accountant (UAE VAT is typically 5%, KSA 15%). */
  taxIncludedInPrices: null as boolean | null,
  returnWindowDays: null as number | null,
  /** Payment methods are enabled in Shopify Payments / gateway, not here. Listed for display only once confirmed. */
  paymentMethods: [] as string[],
  cashOnDelivery: null as boolean | null,
};

export const contact = {
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || null,
  /** International format without "+" or spaces, e.g. 9715XXXXXXXX */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || null,
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || null,
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || null,
  x: process.env.NEXT_PUBLIC_X_URL || null,
};

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/** Public flag: true only when the server has Shopify credentials. Set by the deploy. */
export const checkoutEnabled = process.env.NEXT_PUBLIC_CHECKOUT_ENABLED === "true";
