"use client";

import { AnimatePresence, m } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ProductStage, type StageView } from "@/components/art/ProductStage";
import { getProductPhoto } from "@/lib/data/assets";
import { QtyStepper } from "@/components/commerce/QtyStepper";
import { Price } from "@/components/ui/Price";
import { ArrowIcon, HeartIcon, PlusIcon, MinusIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { NoteSwatch } from "@/components/product/NoteSwatch";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { EASE } from "@/components/motion/ease";
import { useI18n } from "@/lib/i18n/provider";
import { cart } from "@/lib/state/cart";
import { useWishlist, wishlist } from "@/lib/state/wishlist";
import { checkoutEnabled } from "@/lib/config/store";
import type { Product } from "@/lib/data/products";
import { track } from "@/components/analytics/Analytics";
import { fmt } from "@/lib/i18n";
import { whatsappHref } from "@/lib/whatsapp";
import { href } from "@/lib/i18n/config";
import { useRouter } from "next/navigation";

const ALL_VIEWS: StageView[] = ["front", "arch", "lid", "texture"];

/** Views to show: only photographed ones (no duplicates) once any photo exists. */
function viewsFor(p: Product): StageView[] {
  const seen = new Set<string>();
  const shot = ALL_VIEWS.filter((v) => {
    const src = getProductPhoto(p.id, v)?.src;
    if (!src || seen.has(src)) return false;
    seen.add(src);
    return true;
  });
  return shot.length ? shot : ALL_VIEWS;
}

export function ProductDetail({ product: p }: { product: Product }) {
  const { t, l, locale } = useI18n();
  const [qty, setQty] = useState(1);
  const saved = useWishlist((s) => s.ids.includes(p.id));
  const buyRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);
  const router = useRouter();

  useEffect(() => {
    track("view_item", { item_id: p.id, value: p.price.AED, currency: "AED" });
  }, [p.id, p.price.AED]);

  useEffect(() => {
    const el = buyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShowSticky(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const add = (n = qty) => {
    cart.addProduct(p.id, n);
    track("add_to_cart", { item_id: p.id, quantity: n, value: p.price.AED * n, currency: "AED" });
  };

  const wa = whatsappHref(locale, locale === "ar" ? `مرحباً ڤارين، لدي سؤال عن ${p.name.ar}.` : `Hello VAREN, I have a question about ${p.name.en}.`);

  return (
    <>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <Gallery product={p} />

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE.out }}>
              <p className="font-display text-2xl" dir="ltr">N°{p.number}</p>
              <h1 className="font-display mt-1 text-[clamp(2.5rem,4.6vw,3.9rem)] leading-[1] font-medium uppercase tracking-[0.01em] rtl:normal-case">{l(p.name)}</h1>
              {locale === "ar" && <p className="eyebrow mt-3 text-taupe" lang="en">{p.latinName}</p>}
              <p className="mt-3 text-xl text-espresso/85">{t.product.bodyCream}</p>
              <p className="eyebrow mt-4 leading-relaxed text-stone">{l(p.inspiration)}</p>
              <span aria-hidden className="mt-6 block h-px w-16 bg-espresso/30" />
              <p className="font-display mt-6 text-xl italic text-stone rtl:not-italic">{l(p.tagline)}</p>
              <p className="mt-4 max-w-lg leading-relaxed text-espresso/80">{l(p.description)}</p>

              <h2 className="mt-8 text-lg">{t.product.scentNotes}</h2>
              <div className="mt-4 flex flex-wrap gap-4">
                {[p.notes.top[0], p.notes.heart[0], p.notes.base[0]].filter(Boolean).map((n) => (
                  <NoteSwatch key={n.id} id={n.id} label={l(n.name)} size="lg" />
                ))}
              </div>
              <Price price={p.price} className="mt-8 block text-2xl" />

              <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-espresso/10 py-6 text-sm">
                <div>
                  <dt className="eyebrow text-taupe">{t.product.character}</dt>
                  <dd className="mt-2">{l(p.character)}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-taupe">{t.product.packaging}</dt>
                  <dd className="mt-2">{l(p.packaging.description)}</dd>
                </div>
              </dl>

              <div ref={buyRef} className="mt-8 space-y-5">
                <fieldset>
                  <legend className="eyebrow text-taupe">{t.product.size}</legend>
                  <div className="mt-3 flex gap-2">
                    {p.variants.map((v) => (
                      <span key={v.id} aria-current="true" className="inline-flex min-h-11 items-center rounded-full border border-espresso px-5 text-sm">
                        {l(v.label)}
                      </span>
                    ))}
                  </div>
                </fieldset>

                <div className="flex gap-3">
                  <QtyStepper value={qty} onChange={setQty} />
                  <button type="button" onClick={() => add()} className="btn btn-solid-dark group flex-1 justify-between px-6">
                    {t.product.addToBag}
                    <ArrowIcon className="size-4 transition-transform duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={() => wishlist.toggle(p.id)}
                    aria-pressed={saved}
                    aria-label={saved ? t.product.wishlistRemove : t.product.wishlistAdd}
                    className="grid size-[3.25rem] shrink-0 place-items-center rounded-[0.875rem] border border-espresso/20 transition-colors hover:border-espresso"
                  >
                    <HeartIcon filled={saved} className={`size-5 ${saved ? "text-bronze" : ""}`} />
                  </button>
                </div>

                {checkoutEnabled ? (
                  <button
                    type="button"
                    onClick={() => {
                      add();
                      router.push(href(locale, "/checkout"));
                    }}
                    className="btn btn-ghost-dark w-full"
                  >
                    {t.product.buyNow}
                  </button>
                ) : (
                  <p className="text-xs text-stone">{t.product.buyNowPending}</p>
                )}

                <LocaleLink href="/collection" className="link-line inline-flex items-center gap-2 text-sm">
                  {t.product.explore}
                  <ArrowIcon className="size-3.5 -rotate-45 rtl:rotate-45" />
                </LocaleLink>
              </div>

              <p className="mt-6 border-s-2 border-sand/60 ps-4 text-xs leading-relaxed text-stone">
                <span className="eyebrow mb-1.5 block text-bronze">{t.product.concept}</span>
                {t.product.conceptNote}
              </p>

              <div className="mt-8 border-t border-espresso/10">
                <Accordion title={t.product.howTo} defaultOpen>
                  {t.product.howToBody}
                </Accordion>
                <Accordion title={t.product.ingredients}>
                  {p.ingredients ? p.ingredients.join(", ") : (
                    <>
                      <span className="eyebrow mb-2 block text-bronze">{t.product.pending}</span>
                      {t.product.ingredientsPending}
                    </>
                  )}
                </Accordion>
                <Accordion title={t.product.details}>
                  <ul className="space-y-1.5">
                    <li>{t.product.size}: {p.sizeMl} ml</li>
                    <li>{t.product.family}: {l(p.familyLabel)}</li>
                    <li>{t.product.packaging}: {l(p.packaging.description)}</li>
                  </ul>
                </Accordion>
                <Accordion title={t.product.shipping}>
                  {t.product.shippingBody}{" "}
                  <LocaleLink href="/care/shipping" className="underline underline-offset-4">
                    {t.footer.shipping}
                  </LocaleLink>
                  {" · "}
                  <LocaleLink href="/care/returns" className="underline underline-offset-4">
                    {t.footer.returns}
                  </LocaleLink>
                </Accordion>
              </div>

              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm text-stone hover:text-espresso">
                  <WhatsAppIcon className="size-4" /> {t.checkout.whatsapp}
                </a>
              )}
            </m.div>
          </div>
        </div>
      </div>

      {/* mobile sticky add-to-bag */}
      <AnimatePresence>
        {showSticky && (
          <m.div
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "110%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
            className="chrome-glass fixed inset-x-0 bottom-[var(--tabbar-h)] z-40 border-t border-espresso/10 px-4 pb-3 pt-3 shadow-[0_-10px_40px_rgba(46,33,27,.08)] lg:hidden"
          >
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="font-display truncate text-lg leading-tight">{l(p.name)}</p>
                <Price price={p.price} className="text-xs text-stone" />
              </div>
              <button type="button" onClick={() => add(1)} className="btn btn-solid-dark min-h-12 px-6">
                {t.product.addToBag}
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Gallery({ product: p }: { product: Product }) {
  const { t, l } = useI18n();
  const rail = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const name = l(p.name);
  const VIEWS = viewsFor(p);
  const hasPhotos = !!getProductPhoto(p.id, "front");

  // Track the visible slide with IntersectionObserver (direction-agnostic: works in RTL).
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setIndex(Number((e.target as HTMLElement).dataset.i))),
      { root: el, threshold: 0.6 },
    );
    el.querySelectorAll("[data-i]").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <div className="lg:col-span-7">
      {/* mobile: swipe rail */}
      <div className="relative -mx-5 lg:hidden">
        <div ref={rail} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto" aria-label={t.product.details}>
          {VIEWS.map((v, i) => (
            <div key={v} data-i={i} className="w-full shrink-0 snap-center" aria-label={fmt(t.product.image, { n: i + 1, t: VIEWS.length })}>
              <ProductStage product={p} view={v} className={`${VIEWS.length < 4 ? "aspect-[4/3]" : "aspect-[4/5]"} w-full`} title={name} />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2" aria-hidden>
          {VIEWS.map((v, i) => (
            <span key={v} className={`h-[2px] rounded-full transition-all duration-500 ${i === index ? "w-8 bg-espresso" : "w-4 bg-espresso/25"}`} />
          ))}
        </div>
        {!hasPhotos && <span className="eyebrow absolute end-5 top-4 text-stone">{t.common.concept}</span>}
      </div>

      {/* desktop: editorial stack */}
      <div className="hidden gap-4 lg:grid lg:grid-cols-2">
        {VIEWS.map((v, i) => (
          <m.figure
            key={v}
            className={i === 0 || i === 3 || VIEWS.length < 4 ? "col-span-2" : ""}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.1, ease: EASE.out }}
          >
            <ProductStage
              product={p}
              view={v}
              className={i === 0 ? "aspect-[6/5]" : i === 3 || VIEWS.length < 4 ? "aspect-[16/9]" : "aspect-[4/5]"}
              title={name}
            />
            {i === 0 && !hasPhotos && <figcaption className="eyebrow mt-3 text-end text-taupe">{t.common.concept}</figcaption>}
          </m.figure>
        ))}
      </div>
    </div>
  );
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-espresso/10">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex min-h-14 w-full items-center justify-between text-start">
        <span className="eyebrow">{title}</span>
        {open ? <MinusIcon className="size-4" /> : <PlusIcon className="size-4" />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE.out }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-sm leading-relaxed text-espresso/75">{children}</div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
