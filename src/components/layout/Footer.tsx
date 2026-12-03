"use client";

import { Wordmark } from "@/components/brand/Wordmark";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { useI18n } from "@/lib/i18n/provider";
import { contact } from "@/lib/config/store";
import { consent } from "@/lib/state/consent";
import { whatsappHref } from "@/lib/whatsapp";

export function Footer() {
  const { t, locale } = useI18n();
  const year = new Date().getFullYear();

  const socials = [
    { label: "Instagram", href: contact.instagram },
    { label: "TikTok", href: contact.tiktok },
    { label: "X", href: contact.x },
  ].filter((s): s is { label: string; href: string } => !!s.href);

  const wa = whatsappHref(locale);

  return (
    <footer className="grain relative overflow-hidden bg-obsidian text-ivory">
      <div className="container-x relative z-[2] pb-10 pt-24 md:pt-32">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Wordmark className="h-5 w-auto text-ivory" />
            <p className="font-display mt-8 max-w-xs text-2xl leading-snug text-ivory/85">{t.brand.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <FooterCol title={t.footer.care}>
              <FooterLink href="/care/shipping">{t.footer.shipping}</FooterLink>
              <FooterLink href="/care/returns">{t.footer.returns}</FooterLink>
              <FooterLink href="/care/contact">{t.footer.contact}</FooterLink>
              <FooterLink href="/care/faq">{t.footer.faq}</FooterLink>
              <FooterLink href="/track">{t.footer.track}</FooterLink>
            </FooterCol>
            <FooterCol title={t.footer.house}>
              <FooterLink href="/collection">{t.nav.collection}</FooterLink>
              <FooterLink href="/bundles">{t.nav.bundles}</FooterLink>
              <FooterLink href="/scent-finder">{t.nav.finder}</FooterLink>
              <FooterLink href="/story">{t.nav.story}</FooterLink>
            </FooterCol>
            <FooterCol title={t.footer.legal}>
              <FooterLink href="/care/privacy">{t.footer.privacy}</FooterLink>
              <FooterLink href="/care/terms">{t.footer.terms}</FooterLink>
              <li>
                <button type="button" onClick={consent.reopen} className="text-start text-sm text-ivory/65 transition-colors hover:text-ivory">
                  {t.footer.cookies}
                </button>
              </li>
            </FooterCol>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 border-t border-ivory/10 pt-10 md:grid-cols-3 md:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="eyebrow text-stone">{t.footer.social}</span>
            {socials.length ? (
              socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="link-line text-sm text-ivory/80">
                  {s.label}
                </a>
              ))
            ) : (
              <span className="text-sm text-ivory/50">{t.footer.socialPending}</span>
            )}
          </div>
          <div className="flex items-center gap-3 md:justify-center">
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-ivory/80 hover:text-ivory">
                <WhatsAppIcon className="size-4" /> {t.footer.whatsapp}
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-sm text-ivory/45">
                <WhatsAppIcon className="size-4" /> {t.common.whatsappPending}
              </span>
            )}
          </div>
          <div className="flex items-center gap-6 md:justify-end">
            <span className="eyebrow text-stone">{t.footer.language}</span>
            <LanguageSwitch className="link-line text-sm text-ivory/85" />
            <span className="text-sm text-ivory/50">{t.footer.regionValue}</span>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 text-xs text-ivory/40 md:flex-row md:justify-between">
          <p>
            © {year} VAREN. {t.footer.rights}
          </p>
          <p className="max-w-xl md:text-end">{t.footer.concept}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow text-stone">{title}</h2>
      <ul className="mt-6 space-y-3.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <LocaleLink href={href} className="text-sm text-ivory/65 transition-colors duration-500 hover:text-ivory">
        {children}
      </LocaleLink>
    </li>
  );
}
