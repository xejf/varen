export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export type Localized<T = string> = Record<Locale, T>;

export const isLocale = (v: string | undefined | null): v is Locale =>
  !!v && (locales as readonly string[]).includes(v);

export const dirOf = (l: Locale) => (l === "ar" ? "rtl" : "ltr");

/** Builds a locale-prefixed path: href("ar", "/shop") -> "/ar/shop". */
export const href = (l: Locale, path = "/") => `/${l}${path === "/" ? "" : path}`;

/** Swap the locale prefix of a pathname. */
export const switchLocalePath = (pathname: string, to: Locale) => {
  const parts = pathname.split("/");
  if (isLocale(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/") || `/${to}`;
};
