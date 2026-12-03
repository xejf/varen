"use client";

import { PhotoSlot } from "@/components/art/PhotoSlot";
import { Reveal } from "@/components/motion/Reveal";
import { DropIcon, LayersIcon, WavesIcon } from "@/components/ui/Icons";
import { useI18n } from "@/lib/i18n/provider";
import { getProductPhoto } from "@/lib/data/assets";
import type { Product } from "@/lib/data/products";

/** "The Fragrance Ritual" band on the product page: copy left, cream macro right. */
export function FragranceRitual({ product: p }: { product: Product }) {
  const { t } = useI18n();
  const photo = getProductPhoto(p.id, "texture");
  const steps = [
    { Icon: DropIcon, label: t.product.ritualApply },
    { Icon: WavesIcon, label: t.product.ritualScent },
    { Icon: LayersIcon, label: t.product.ritualLayer },
  ];
  return (
    <section aria-labelledby="ritual-band" className="sunlight overflow-hidden bg-linen py-20 md:py-28">
      <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 id="ritual-band" className="font-display text-[clamp(2.4rem,4.4vw,3.6rem)] leading-[1.05] italic rtl:not-italic">
            {t.product.ritualTitle}
          </h2>
          <p className="mt-3 text-xl">{t.product.ritualSub}</p>
          <p className="mt-6 max-w-md leading-relaxed text-espresso/80">{t.product.ritualBody}</p>
          <ul className="mt-10 flex divide-x divide-espresso/15 rtl:divide-x-reverse">
            {steps.map(({ Icon, label }) => (
              <li key={label} className="flex flex-1 flex-col items-center gap-3 px-3 text-center first:ps-0 last:pe-0">
                <Icon className="size-8" strokeWidth={1} />
                <span className="text-sm">{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7" y={40}>
          <PhotoSlot
            src={photo?.src}
            shot={`N° ${p.number} · Texture`}
            tint={`${p.packaging.body}22`}
            className="aspect-[5/4] w-full"
          />
        </Reveal>
      </div>
    </section>
  );
}
