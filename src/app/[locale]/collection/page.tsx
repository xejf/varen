import { CollectionView } from "@/components/pages/CollectionView";
import { getDictionary } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = ({ params }: PageProps<"/[locale]/collection">) =>
  pageMeta(params, "/collection", (l) => getDictionary(l).collectionPage.title, (l) => getDictionary(l).collectionPage.intro);

export default function Page() {
  return <CollectionView />;
}
