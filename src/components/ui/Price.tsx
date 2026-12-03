"use client";

import { useI18n } from "@/lib/i18n/provider";
import { formatMoney, priceIn, type PriceMap } from "@/lib/currency";

export function Price({ price, className }: { price: PriceMap; className?: string }) {
  const { locale } = useI18n();
  const v = priceIn(price);
  return <span className={className}>{v === null ? "—" : formatMoney(v, locale)}</span>;
}

export function Money({ amount, className }: { amount: number; className?: string }) {
  const { locale } = useI18n();
  return <span className={className}>{formatMoney(amount, locale)}</span>;
}
