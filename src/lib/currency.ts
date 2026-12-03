import { currencies, defaultCurrency, type CurrencyCode } from "@/lib/config/store";
import type { Locale } from "@/lib/i18n/config";

export type PriceMap = { AED: number } & Partial<Record<string, number>>;

export function priceIn(price: PriceMap, currency: CurrencyCode = defaultCurrency): number | null {
  const v = price[currency];
  return typeof v === "number" ? v : null;
}

export function formatMoney(amount: number, locale: Locale, currency: CurrencyCode = defaultCurrency) {
  const c = currencies[currency];
  const num = new Intl.NumberFormat(locale === "ar" ? "ar-AE" : "en-AE", {
    minimumFractionDigits: c.decimals,
    maximumFractionDigits: c.decimals,
  }).format(amount);
  if (locale === "ar") {
    const sym: Record<CurrencyCode, string> = { AED: "د.إ", SAR: "ر.س", KWD: "د.ك", QAR: "ر.ق", BHD: "د.ب", OMR: "ر.ع" };
    return `${num} ${sym[currency]}`;
  }
  return `${currency} ${num}`;
}
