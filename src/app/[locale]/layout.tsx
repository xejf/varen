import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { body, bodyAr, display, displayAr } from "../fonts";
import { I18nProvider } from "@/lib/i18n/provider";
import { dirOf, isLocale, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TabBar } from "@/components/layout/TabBar";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import { SearchOverlay } from "@/components/commerce/SearchOverlay";
import { ConsentBanner } from "@/components/analytics/ConsentBanner";
import { Analytics } from "@/components/analytics/Analytics";
import { siteUrl } from "@/lib/config/store";
import { JsonLd, organizationLd } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#f4efe7",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.title, template: "%s — VAREN" },
    description: t.meta.description,
    applicationName: "VAREN",
    alternates: { canonical: `/${locale}`, languages: { en: "/en", ar: "/ar", "x-default": "/en" } },
    openGraph: {
      type: "website",
      siteName: "VAREN",
      title: t.meta.title,
      description: t.meta.description,
      locale: locale === "ar" ? "ar_AE" : "en_AE",
      alternateLocale: locale === "ar" ? ["en_AE"] : ["ar_AE"],
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
    formatDetection: { telephone: false },
    appleWebApp: { capable: true, title: "VAREN", statusBarStyle: "default" },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <html
      lang={locale}
      dir={dirOf(locale)}
      className={`${display.variable} ${body.variable} ${displayAr.variable} ${bodyAr.variable}`}
      suppressHydrationWarning
    >
      <body>
        <a
          href="#main"
          className="sr-only bg-espresso px-4 py-3 text-sm text-cream focus:not-sr-only focus:fixed focus:start-4 focus:top-3 focus:z-[100]"
        >
          {t.nav.skip}
        </a>
        <I18nProvider locale={locale}>
          <MotionProvider>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <TabBar />
            <CartDrawer />
            <SearchOverlay />
            <ConsentBanner />
            <Analytics />
          </MotionProvider>
        </I18nProvider>
        <JsonLd data={organizationLd()} />
      </body>
    </html>
  );
}
