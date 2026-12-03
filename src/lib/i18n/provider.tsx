"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale, Localized } from "./config";
import { getDictionary, type Dictionary } from "./index";

type Ctx = { locale: Locale; t: Dictionary; dir: "ltr" | "rtl"; l: <T>(v: Localized<T>) => T };
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value: Ctx = {
    locale,
    t: getDictionary(locale),
    dir: locale === "ar" ? "rtl" : "ltr",
    l: (v) => v[locale],
  };
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
