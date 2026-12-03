"use client";

import { AnimatePresence, m } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Jar } from "@/components/art/Jar";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { Money } from "@/components/ui/Price";
import { CloseIcon } from "@/components/ui/Icons";
import { QtyStepper } from "@/components/commerce/QtyStepper";
import { EASE } from "@/components/motion/ease";
import { useI18n } from "@/lib/i18n/provider";
import { cart, cartTotals, linePrice, useCart, type CartLine } from "@/lib/state/cart";
import { getProductById } from "@/lib/data/products";
import { getBundle } from "@/lib/data/bundles";

export function CartDrawer() {
  const { t, dir } = useI18n();
  const open = useCart((s) => s.open);
  const lines = useCart((s) => s.lines);
  const { count, subtotal } = cartTotals(lines);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [promo, setPromo] = useState("");
  const [promoMsg, setPromoMsg] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const id = window.setTimeout(() => closeRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") cart.close();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])',
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus?.();
    };
  }, [open]);

  const offscreen = dir === "rtl" ? "-100%" : "100%";

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]">
          <m.button
            type="button"
            aria-label={t.cart.close}
            tabIndex={-1}
            className="absolute inset-0 cursor-default bg-black/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE.apple }}
            onClick={cart.close}
          />
          <m.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="absolute inset-y-0 end-0 flex w-full max-w-[30rem] flex-col bg-ivory text-obsidian shadow-[0_0_80px_rgba(0,0,0,.35)]"
            initial={{ x: offscreen }}
            animate={{ x: 0 }}
            exit={{ x: offscreen }}
            transition={{ type: "spring", stiffness: 260, damping: 34, mass: 0.9 }}
          >
            <div className="flex items-center justify-between border-b border-obsidian/10 px-6 py-5 sm:px-8">
              <h2 id="cart-title" className="font-display text-2xl">
                {t.cart.title} {count > 0 && <span className="eyebrow ms-2 align-middle text-stone">({count})</span>}
              </h2>
              <button ref={closeRef} type="button" onClick={cart.close} aria-label={t.cart.close} className="-me-2 grid size-11 place-items-center">
                <CloseIcon className="size-6" />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-8 px-8 text-center">
                <p className="font-display text-3xl text-obsidian/80">{t.cart.empty}</p>
                <LocaleLink href="/collection" onClick={cart.close} className="btn btn-solid-dark">
                  {t.cart.emptyCta}
                </LocaleLink>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-obsidian/10 overflow-y-auto overscroll-contain px-6 sm:px-8">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <m.li
                        key={l.key}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.5, ease: EASE.out }}
                        className="overflow-hidden"
                      >
                        <CartLineRow line={l} />
                      </m.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="border-t border-obsidian/10 bg-ivory-deep/60 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 sm:px-8">
                  <form
                    className="mb-5 flex gap-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setPromoMsg(true);
                    }}
                  >
                    <label htmlFor="promo" className="sr-only">
                      {t.cart.promo}
                    </label>
                    <input
                      id="promo"
                      value={promo}
                      onChange={(e) => setPromo(e.target.value)}
                      placeholder={t.cart.promo}
                      className="min-h-11 flex-1 border-b border-obsidian/25 bg-transparent px-1 text-sm uppercase tracking-wider placeholder:normal-case placeholder:tracking-normal placeholder:text-stone focus:border-obsidian focus:outline-none"
                    />
                    <button type="submit" disabled={!promo.trim()} className="eyebrow min-h-11 px-3 disabled:opacity-40">
                      {t.cart.apply}
                    </button>
                  </form>
                  {promoMsg && (
                    <p role="status" className="-mt-2 mb-5 text-xs leading-relaxed text-ash">
                      {t.cart.promoPending}
                    </p>
                  )}
                  <div className="flex items-baseline justify-between">
                    <span className="eyebrow">{t.cart.subtotal}</span>
                    <Money amount={subtotal} className="font-display text-2xl" />
                  </div>
                  <p className="mt-2 text-xs text-ash">{t.cart.shippingNote}</p>
                  <LocaleLink href="/checkout" onClick={cart.close} className="btn btn-solid-dark mt-6 w-full">
                    {t.cart.checkout}
                  </LocaleLink>
                  <p className="mt-3 text-center text-[11px] text-stone">{t.cart.persisted}</p>
                </div>
              </>
            )}
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function CartLineRow({ line }: { line: CartLine }) {
  const { t, l } = useI18n();
  const price = linePrice(line);

  if (line.kind === "product") {
    const p = getProductById(line.productId);
    if (!p) return null;
    return (
      <div className="flex gap-5 py-6">
        <LocaleLink href={`/product/${p.slug}`} onClick={cart.close} className="grid size-24 shrink-0 place-items-center bg-espresso">
          <Jar packaging={p.packaging} label={p.latinName} className="w-[84%]" />
        </LocaleLink>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex justify-between gap-4">
            <div>
              <p className="eyebrow text-stone">N° {p.number}</p>
              <LocaleLink href={`/product/${p.slug}`} onClick={cart.close} className="font-display mt-1.5 block text-lg leading-tight">
                {l(p.name)}
              </LocaleLink>
              <p className="mt-1 text-xs text-ash">{l(p.variants[0].label)}</p>
            </div>
            <Money amount={price * line.qty} className="text-sm" />
          </div>
          <div className="mt-auto flex items-center justify-between pt-3">
            <QtyStepper value={line.qty} onChange={(q) => cart.setQty(line.key, q)} size="sm" allowZero />
            <button type="button" onClick={() => cart.remove(line.key)} className="text-xs text-ash underline-offset-4 hover:underline">
              {t.cart.remove}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const b = getBundle(line.bundleId);
  if (!b) return null;
  return (
    <div className="flex gap-5 py-6">
      <div className="relative grid size-24 shrink-0 place-items-center overflow-hidden bg-espresso">
        {line.items.slice(0, 3).map((id, i) => {
          const p = getProductById(id);
          if (!p) return null;
          return (
            <Jar
              key={id + i}
              packaging={p.packaging}
              label={p.latinName}
              className="absolute w-[58%]"
              style={{ transform: `translate(${(i - 1) * 22}%, ${i === 1 ? -6 : 6}%)`, zIndex: i === 1 ? 2 : 1 }}
            />
          );
        })}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-4">
          <div className="min-w-0">
            <p className="eyebrow text-bronze-deep">{t.cart.set}</p>
            <p className="font-display mt-1.5 text-lg leading-tight">{l(b.name)}</p>
            <p className="mt-1 text-xs leading-relaxed text-ash">
              {line.items.map((id) => (getProductById(id) ? l(getProductById(id)!.name) : id)).join(" · ")}
            </p>
          </div>
          <Money amount={price * line.qty} className="text-sm" />
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <QtyStepper value={line.qty} onChange={(q) => cart.setQty(line.key, q)} size="sm" allowZero />
          <button type="button" onClick={() => cart.remove(line.key)} className="text-xs text-ash underline-offset-4 hover:underline">
            {t.cart.remove}
          </button>
        </div>
      </div>
    </div>
  );
}
