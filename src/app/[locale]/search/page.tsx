import { notFound } from "next/navigation";
import { SearchView } from "@/components/pages/SearchView";
import { PageHeader } from "@/components/ui/PageHeader";
import { getDictionary } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n/config";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = async ({ params }: PageProps<"/[locale]/search">) => ({
  ...(await pageMeta(params, "/search", (l) => getDictionary(l).search.title)),
  robots: { index: false },
});

export default async function Page({ params }: PageProps<"/[locale]/search">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <>
      <PageHeader title={t.search.title} />
      <div className="paper pb-28">
        <div className="container-x">
          <SearchView />
        </div>
      </div>
    </>
  );
}
