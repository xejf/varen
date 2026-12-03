import { PageHeader } from "@/components/ui/PageHeader";
import { ShopView } from "@/components/pages/ShopView";
import { getDictionary } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n/config";
import { pageMeta } from "@/lib/meta";
import { notFound } from "next/navigation";

export const generateMetadata = ({ params }: PageProps<"/[locale]/shop">) =>
  pageMeta(params, "/shop", (l) => getDictionary(l).shop.title, (l) => getDictionary(l).shop.intro);

export default async function Page({ params }: PageProps<"/[locale]/shop">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <>
      <PageHeader eyebrow="VAREN" title={t.shop.title} intro={t.shop.intro} image="shop-banner" />
      <ShopView />
    </>
  );
}
