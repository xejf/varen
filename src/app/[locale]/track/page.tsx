import { notFound } from "next/navigation";
import { TrackView } from "@/components/pages/TrackView";
import { PageHeader } from "@/components/ui/PageHeader";
import { getDictionary } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n/config";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = ({ params }: PageProps<"/[locale]/track">) => pageMeta(params, "/track", (l) => getDictionary(l).track.title);

export default async function Page({ params }: PageProps<"/[locale]/track">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <>
      <PageHeader title={t.track.title} intro={t.track.intro} image="ingredients-banner" />
      <div className="paper pb-28">
        <div className="container-x">
          <TrackView />
        </div>
      </div>
    </>
  );
}
