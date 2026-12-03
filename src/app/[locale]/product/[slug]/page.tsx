import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProductDetail } from "@/components/product/ProductDetail";
import { FragrancePyramid } from "@/components/product/FragrancePyramid";
import { FragranceRitual } from "@/components/product/FragranceRitual";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { getProduct, products } from "@/lib/data/products";
import { getDictionary } from "@/lib/i18n";
import { href, isLocale, locales } from "@/lib/i18n/config";
import { JsonLd, productLd } from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/product/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getProduct(slug);
  if (!p || !isLocale(locale)) return {};
  const title = `${p.name[locale]} — ${p.familyLabel[locale]}`;
  return {
    title,
    description: `${p.tagline[locale]} ${p.description[locale]}`.slice(0, 160),
    alternates: { canonical: `/${locale}/product/${slug}`, languages: { en: `/en/product/${slug}`, ar: `/ar/product/${slug}` } },
    openGraph: { title, description: p.tagline[locale], type: "website" },
  };
}

export default async function ProductPage({ params }: PageProps<"/[locale]/product/[slug]">) {
  const { locale, slug } = await params;
  const p = getProduct(slug);
  if (!p || !isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <div className="paper sunlight pb-24 pt-[calc(var(--header-h)+1.5rem)] md:pb-32">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-taupe md:mb-10">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href={href(locale, "/")} className="hover:text-espresso">{t.nav.home}</Link> /
              </li>
              <li>
                <Link href={href(locale, "/collection")} className="hover:text-espresso">{t.nav.collection}</Link> /
              </li>
              <li aria-current="page" className="text-espresso">{p.name[locale]}</li>
            </ol>
          </nav>
          <ProductDetail product={p} />
        </div>
      </div>

      <FragranceRitual product={p} />

      <section aria-labelledby="profile-title" className="velvet relative py-24 text-cream md:py-36">
        <div className="container-x relative z-[2]">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-20">
            <div>
              <p className="eyebrow text-sand">{t.product.profile}</p>
              <h2 id="profile-title" className="font-display mt-5 text-[clamp(2.2rem,4.5vw,4rem)] leading-[1.05]">
                {t.product.pyramid}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-cream/60">{p.character[locale]}</p>
          </div>
          <FragrancePyramid product={p} />
        </div>
      </section>

      <RelatedProducts current={p.id} />
      <JsonLd data={productLd(p, locale)} />
    </>
  );
}
