"use client";

import { BundleBuilder } from "@/components/commerce/BundleBuilder";
import { Reveal, RevealLines } from "@/components/motion/Reveal";
import { useI18n } from "@/lib/i18n/provider";

export function BundlesSection() {
  const { t } = useI18n();
  return (
    <section id="signature" aria-labelledby="bundles-title" className="grain relative bg-obsidian py-24 text-ivory md:py-40">
      <div className="container-x relative z-[2]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Reveal>
              <p className="eyebrow text-bronze">{t.bundles.eyebrow}</p>
            </Reveal>
            <RevealLines lines={[t.bundles.title]} className="font-display mt-6 text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02]" />
          </div>
          <Reveal className="md:col-span-4 md:col-start-9" delay={0.1}>
            <p className="leading-relaxed text-ivory/65">{t.bundles.intro}</p>
          </Reveal>
        </div>
        <Reveal className="mt-14" delay={0.1} amount={0.1}>
          <BundleBuilder tone="dark" />
        </Reveal>
      </div>
    </section>
  );
}
