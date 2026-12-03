import { notFound } from "next/navigation";
import { AccountView } from "@/components/pages/AccountView";
import { PageHeader } from "@/components/ui/PageHeader";
import { getDictionary } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n/config";
import { pageMeta } from "@/lib/meta";
import { getCommerce } from "@/lib/commerce";

export const generateMetadata = async ({ params }: PageProps<"/[locale]/account">) => ({
  ...(await pageMeta(params, "/account", (l) => getDictionary(l).account.title)),
  robots: { index: false },
});

export default async function Page({ params }: PageProps<"/[locale]/account">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const commerce = getCommerce();
  const loginUrl = commerce.customerLoginUrl();
  return (
    <>
      <PageHeader eyebrow="VAREN" title={t.account.title} intro={t.account.intro} image="shop-banner" />
      <div className="paper pb-28">
        <div className="container-x">
          <AccountView accountsEnabled={!!loginUrl} loginUrl={loginUrl} />
        </div>
      </div>
    </>
  );
}
