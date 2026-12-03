import { ScentFinder } from "@/components/pages/ScentFinder";
import { getDictionary } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = ({ params }: PageProps<"/[locale]/scent-finder">) =>
  pageMeta(params, "/scent-finder", (l) => getDictionary(l).nav.finder, (l) => getDictionary(l).finder.intro);

export default function Page() {
  return <ScentFinder />;
}
