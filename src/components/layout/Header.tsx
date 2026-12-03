"use client";

import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/brand/Wordmark";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from "@/components/ui/Icons";
import { EASE } from "@/components/motion/ease";
import { useI18n } from "@/lib/i18n/provider";
import { cart, useCart } from "@/lib/state/cart";
import { ui, useUI } from "@/lib/state/ui";
import { useWishlist } from "@/lib/state/wishlist";
import { fmt } from "@/lib/i18n";

export function Header() {
  const { t, locale } = useI18n();
  const pathname = usePathname();
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  // Pages that open on a dark, full-bleed visual get the overlay header.
  const darkPage = isHome || ["/scent-finder", "/story", "/collection"].some((r) => pathname.startsWith(`/${locale}${r}`));
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuOpen = useUI((s) => s.menu);
  const count = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  const wishCount = useWishlist((s) => s.ids.length);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    // Apple-like: tuck away on scroll down, return on scroll up.
    setHidden(y > 320 && y > prev + 2 && !menuOpen);
    if (y < prev - 2) setHidden(false);
  });

  // close menu on navigation
  useEffect(() => {
    ui.closeMenu();
  }, [pathname]);

  const overlay = darkPage && !scrolled && !menuOpen;
  const dark = darkPage || menuOpen;

  const nav = [
    { href: "/shop", label: t.nav.shop },
    { href: "/collection", label: t.nav.collection },
    { href: "/scent-finder", label: t.nav.finder },
    { href: "/story", label: t.nav.story },
  ];

  const color = dark ? "text-ivory" : "text-obsidian";
  const bg = overlay
    ? "bg-transparent"
    : dark
      ? "bg-obsidian/95 border-b border-ivory/10"
      : "bg-ivory/95 border-b border-obsidian/10";

  return (
    <>
      <m.header
        className={`fixed inset-x-0 top-0 z-50 ${color} transition-[background-color,border-color] duration-700 ease-[cubic-bezier(.25,.1,.25,1)] ${bg}`}
        initial={false}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.6, ease: EASE.apple }}
      >
        {overlay && (
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 to-transparent" />
        )}
        <div className="container-x relative grid h-[var(--header-h)] grid-cols-[1fr_auto_1fr] items-center">
          {/* start */}
          <div className="flex items-center gap-8">
            <button
              type="button"
              className="-ms-2 grid size-11 place-items-center lg:hidden"
              aria-label={menuOpen ? t.nav.close : t.nav.menu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => (menuOpen ? ui.closeMenu() : ui.openMenu())}
            >
              {menuOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
            </button>
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-8">
                {nav.map((n) => (
                  <li key={n.href}>
                    <LocaleLink
                      href={n.href}
                      aria-current={pathname.startsWith(`/${locale}${n.href}`) ? "page" : undefined}
                      className="eyebrow link-line py-2"
                    >
                      {n.label}
                    </LocaleLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* wordmark */}
          <LocaleLink href="/" aria-label={`VAREN — ${t.nav.home}`} className="block px-2">
            <Wordmark decorative className="h-[15px] w-auto sm:h-[17px]" />
          </LocaleLink>

          {/* end */}
          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <LanguageSwitch className="eyebrow link-line me-3 hidden py-2 sm:inline-block" />
            <button
              type="button"
              onClick={ui.openSearch}
              aria-label={t.search.open}
              className="grid size-11 place-items-center opacity-90 transition-opacity hover:opacity-100"
            >
              <SearchIcon className="size-[21px]" />
            </button>
            <LocaleLink
              href="/account"
              aria-label={t.nav.account}
              className="hidden size-11 place-items-center opacity-90 transition-opacity hover:opacity-100 sm:grid"
            >
              <UserIcon className="size-[21px]" />
            </LocaleLink>
            <LocaleLink
              href="/wishlist"
              aria-label={t.nav.wishlist}
              className="relative hidden size-11 place-items-center opacity-90 transition-opacity hover:opacity-100 md:grid"
            >
              <HeartIcon className="size-[20px]" />
              {wishCount > 0 && <span className="absolute end-2 top-2.5 size-1.5 rounded-full bg-bronze" aria-hidden />}
            </LocaleLink>
            <button
              type="button"
              onClick={cart.open}
              aria-label={fmt(t.cart.open, { n: count })}
              className="relative -me-2 grid size-11 place-items-center"
            >
              <BagIcon className="size-[22px]" />
              <AnimatePresence>
                {count > 0 && (
                  <m.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 28 }}
                    className="absolute end-0.5 top-1 grid min-w-[18px] place-items-center rounded-full bg-bronze px-1 text-[10px] font-medium leading-[18px] text-obsidian"
                    aria-hidden
                  >
                    {count}
                  </m.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </m.header>

      <MobileMenu nav={nav} />
    </>
  );
}

function MobileMenu({ nav }: { nav: { href: string; label: string }[] }) {
  const { t } = useI18n();
  const open = useUI((s) => s.menu);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && ui.closeMenu();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const secondary = [
    { href: "/bundles", label: t.nav.bundles },
    { href: "/account", label: t.nav.account },
    { href: "/wishlist", label: t.nav.wishlist },
    { href: "/track", label: t.footer.track },
  ];

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menu}
          className="fixed inset-0 z-40 flex flex-col bg-obsidian pt-[var(--header-h)] text-ivory lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          transition={{ duration: 0.5, ease: EASE.apple }}
        >
          <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-between overflow-y-auto pb-10 pt-10">
            <m.ul
              className="space-y-1"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
            >
              {nav.map((n, i) => (
                <m.li
                  key={n.href}
                  variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE.out } } }}
                >
                  <LocaleLink href={n.href} className="flex items-baseline gap-4 py-2" onClick={ui.closeMenu}>
                    <span className="eyebrow text-bronze">0{i + 1}</span>
                    <span className="font-display text-[2.6rem] leading-[1.1]">{n.label}</span>
                  </LocaleLink>
                </m.li>
              ))}
            </m.ul>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.4, duration: 0.6 } }}
              className="mt-12 space-y-6"
            >
              <div className="hairline" />
              <ul className="grid grid-cols-2 gap-y-4">
                {secondary.map((s) => (
                  <li key={s.href}>
                    <LocaleLink href={s.href} onClick={ui.closeMenu} className="text-sm text-ivory/75">
                      {s.label}
                    </LocaleLink>
                  </li>
                ))}
              </ul>
              <LanguageSwitch className="eyebrow inline-flex min-h-11 items-center border border-ivory/25 px-5" />
            </m.div>
          </nav>
        </m.div>
      )}
    </AnimatePresence>
  );
}
