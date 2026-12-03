import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { BundlesView } from "@/components/pages/BundlesView";
import { getDictionary } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n/config";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = ({ params }: PageProps<"/[locale]/bundles">) =>
  pageMeta(params, "/bundles", (l) => getDictionary(l).bundles.eyebrow, (l) => getDictionary(l).bundles.intro);

export default async function Page({ params }: PageProps<"/[locale]/bundles">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <>
      <PageHeader eyebrow={t.bundles.eyebrow} title={t.bundles.title} intro={t.bundles.intro} image="ingredients-banner" />
      <div className="paper pb-28">
        <div className="container-x">
          <BundlesView />
        </div>
      </div>
    </>
  );
}
