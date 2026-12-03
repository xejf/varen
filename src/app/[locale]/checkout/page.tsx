import { notFound } from "next/navigation";
import { CheckoutView } from "@/components/pages/CheckoutView";
import { PageHeader } from "@/components/ui/PageHeader";
import { getDictionary } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n/config";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = async ({ params }: PageProps<"/[locale]/checkout">) => ({
  ...(await pageMeta(params, "/checkout", (l) => getDictionary(l).checkout.title)),
  robots: { index: false },
});

export default async function Page({ params }: PageProps<"/[locale]/checkout">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <>
      <PageHeader title={t.checkout.title} />
      <div className="paper pb-28">
        <div className="container-x">
          <CheckoutView />
        </div>
      </div>
    </>
  );
}
