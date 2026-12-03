import { StoryView } from "@/components/pages/StoryView";
import { getDictionary } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = ({ params }: PageProps<"/[locale]/story">) =>
  pageMeta(params, "/story", (l) => getDictionary(l).story.eyebrow, (l) => getDictionary(l).story.p1);

export default function Page() {
  return <StoryView />;
}
