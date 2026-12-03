"use client";

import { AnimatePresence, m } from "motion/react";
import { usePathname } from "next/navigation";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { BagIcon, GridIcon, HeartIcon, HomeIcon, SparkIcon } from "@/components/ui/Icons";
import { useI18n } from "@/lib/i18n/provider";
import { cart, useCart } from "@/lib/state/cart";
import { useWishlist } from "@/lib/state/wishlist";
import { fmt } from "@/lib/i18n";

/**
 * iOS-style tab bar for phones and tablets: frosted, thumb-reach, with the
 * safe-area inset respected so it sits above the home indicator. Hidden on
 * desktop, where the header carries navigation.
 */
export function TabBar() {
  const { t, locale } = useI18n();
  const pathname = usePathname();
  const count = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  const saved = useWishlist((s) => s.ids.length);

  const at = (href: string) =>
    href === "/" ? pathname === `/${locale}` || pathname === `/${locale}/` : pathname.startsWith(`/${locale}${href}`);

  const tabs = [
    { href: "/", label: t.nav.tabs.home, Icon: HomeIcon },
    { href: "/shop", label: t.nav.tabs.shop, Icon: GridIcon },
    { href: "/scent-finder", label: t.nav.tabs.finder, Icon: SparkIcon },
    { href: "/wishlist", label: t.nav.tabs.saved, Icon: HeartIcon, dot: saved > 0 },
  ];

  return (
    <nav
      aria-label="Tabs"
      className="chrome-glass fixed inset-x-0 bottom-0 z-50 border-t border-espresso/10 pb-[env(safe-area-inset-bottom)] text-espresso lg:hidden"
    >
      <ul className="mx-auto grid h-14 max-w-xl grid-cols-5">
        {tabs.map(({ href, label, Icon, dot }) => {
          const active = at(href);
          return (
            <li key={href}>
              <LocaleLink
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-full flex-col items-center justify-center gap-1 transition-colors ${active ? "text-espresso" : "text-stone/80"}`}
              >
                <Icon className="size-[22px]" strokeWidth={active ? 1.6 : 1.2} />
                <span className="text-[10px] leading-none font-medium tracking-wide">{label}</span>
                {dot && <span aria-hidden className="absolute top-2 start-[calc(50%+8px)] size-1.5 rounded-full bg-bronze" />}
              </LocaleLink>
            </li>
          );
        })}
        <li>
          <button
            type="button"
            onClick={cart.open}
            aria-label={fmt(t.cart.open, { n: count })}
            className="relative flex h-full w-full flex-col items-center justify-center gap-1 text-stone/80"
          >
            <BagIcon className="size-[22px]" strokeWidth={1.2} />
            <span className="text-[10px] leading-none font-medium tracking-wide">{t.nav.tabs.bag}</span>
            <AnimatePresence>
              {count > 0 && (
                <m.span
                  key={count}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 28 }}
                  aria-hidden
                  className="absolute top-1 start-[calc(50%+4px)] grid min-w-[18px] place-items-center rounded-full bg-espresso px-1 text-[10px] leading-[18px] font-medium text-cream"
                >
                  {count}
                </m.span>
              )}
            </AnimatePresence>
          </button>
        </li>
      </ul>
    </nav>
  );
}
