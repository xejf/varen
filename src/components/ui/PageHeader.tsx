"use client";

import { Reveal, RevealLines } from "@/components/motion/Reveal";
import { PhotoSlot } from "@/components/art/PhotoSlot";
import { getEditorialPhoto, type EditorialId } from "@/lib/data/assets";
import { useI18n } from "@/lib/i18n/provider";

export function PageHeader({
  eyebrow,
  title,
  intro,
  tone = "light",
  image,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  /** Optional wide photograph under the title, revealed on load. */
  image?: EditorialId;
  children?: React.ReactNode;
}) {
  const { l } = useI18n();
  const dark = tone === "dark";
  const photo = image ? getEditorialPhoto(image) : null;
  return (
    <header className={`${dark ? "velvet text-cream" : "paper"} relative pb-14 pt-[calc(var(--header-h)+4rem)] md:pb-20 md:pt-[calc(var(--header-h)+6rem)]`}>
      <div className="container-x relative z-[2]">
        {eyebrow && (
          <Reveal>
            <p className={`eyebrow ${dark ? "text-sand" : "text-bronze"}`}>{eyebrow}</p>
          </Reveal>
        )}
        <RevealLines as="h1" immediate lines={[title]} className="font-display mt-5 max-w-4xl text-[clamp(2.8rem,7vw,6rem)] leading-[0.98] text-balance" />
        {intro && (
          <Reveal delay={0.15}>
            <p className={`mt-6 max-w-xl leading-relaxed ${dark ? "text-cream/65" : "text-stone"}`}>{intro}</p>
          </Reveal>
        )}
        {photo?.src && (
          <PhotoSlot
            src={photo.src}
            alt={l(photo.alt)}
            shot=""
            immediate
            sizes="(min-width: 1536px) 1440px, 100vw"
            className="mt-10 aspect-[12/7] w-full shadow-[0_24px_60px_-32px_rgba(46,33,27,.4)] sm:aspect-[24/7] md:mt-14"
          />
        )}
        {children}
      </div>
    </header>
  );
}
