import { notFound } from "next/navigation";
import { WishlistView } from "@/components/pages/WishlistView";
import { PageHeader } from "@/components/ui/PageHeader";
import { getDictionary } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n/config";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = async ({ params }: PageProps<"/[locale]/wishlist">) => ({
  ...(await pageMeta(params, "/wishlist", (l) => getDictionary(l).wishlist.title)),
  robots: { index: false },
});

export default async function Page({ params }: PageProps<"/[locale]/wishlist">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <>
      <PageHeader title={t.wishlist.title} intro={t.wishlist.intro} image="ingredients-banner" />
      <div className="paper pb-28">
        <div className="container-x">
          <WishlistView />
        </div>
      </div>
    </>
  );
}
