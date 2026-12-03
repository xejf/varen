import { notFound } from "next/navigation";
import { CareView } from "@/components/pages/CareView";
import { PageHeader } from "@/components/ui/PageHeader";
import { getDictionary } from "@/lib/i18n";
import { isLocale, locales } from "@/lib/i18n/config";
import { CARE_TOPICS, type CareTopic } from "@/lib/config/care";
import type { Metadata } from "next";

export function generateStaticParams() {
  return locales.flatMap((locale) => CARE_TOPICS.map((topic) => ({ locale, topic })));
}

const titleKey = { shipping: "shipping", returns: "returns", contact: "contact", faq: "faq", privacy: "privacy", terms: "terms" } as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/care/[topic]">): Promise<Metadata> {
  const { locale, topic } = await params;
  if (!isLocale(locale) || !CARE_TOPICS.includes(topic as CareTopic)) return {};
  const t = getDictionary(locale);
  return {
    title: t.footer[titleKey[topic as CareTopic]],
    alternates: { canonical: `/${locale}/care/${topic}`, languages: { en: `/en/care/${topic}`, ar: `/ar/care/${topic}` } },
  };
}

export default async function Page({ params }: PageProps<"/[locale]/care/[topic]">) {
  const { locale, topic } = await params;
  if (!isLocale(locale) || !CARE_TOPICS.includes(topic as CareTopic)) notFound();
  const t = getDictionary(locale);
  return (
    <>
      <PageHeader eyebrow={t.care.title} title={t.footer[titleKey[topic as CareTopic]]} />
      <div className="paper pb-28">
        <div className="container-x">
          <CareView topic={topic as CareTopic} />
        </div>
      </div>
    </>
  );
}
