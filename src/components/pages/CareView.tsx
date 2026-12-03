"use client";

import { LocaleLink } from "@/components/ui/LocaleLink";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { useI18n } from "@/lib/i18n/provider";
import { contact, shippingZones } from "@/lib/config/store";
import { whatsappHref } from "@/lib/whatsapp";
import { formatMoney } from "@/lib/currency";

import type { CareTopic } from "@/lib/config/care";

export function CareView({ topic }: { topic: CareTopic }) {
  const { t, l, locale } = useI18n();
  const wa = whatsappHref(locale);
  const nav: [CareTopic, string][] = [
    ["shipping", t.footer.shipping],
    ["returns", t.footer.returns],
    ["contact", t.footer.contact],
    ["faq", t.footer.faq],
    ["privacy", t.footer.privacy],
    ["terms", t.footer.terms],
  ];

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
      <nav aria-label={t.care.title} className="lg:col-span-3">
        <ul className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 lg:mx-0 lg:block lg:space-y-1 lg:px-0">
          {nav.map(([k, label]) => (
            <li key={k} className="shrink-0">
              <LocaleLink
                href={`/care/${k}`}
                aria-current={k === topic ? "page" : undefined}
                className={`block min-h-11 px-4 py-3 text-sm transition-colors lg:px-0 ${k === topic ? "bg-espresso text-cream lg:bg-transparent lg:text-espresso lg:underline lg:underline-offset-8" : "text-stone hover:text-espresso"}`}
              >
                {label}
              </LocaleLink>
            </li>
          ))}
        </ul>
      </nav>

      <article className="max-w-2xl leading-relaxed text-espresso/80 lg:col-span-8 lg:col-start-5">
        {topic === "shipping" && (
          <>
            <h2 className="font-display text-4xl text-espresso">{t.care.shippingTitle}</h2>
            <p className="mt-6">{t.care.shippingBody}</p>
            <h3 className="eyebrow mt-12 text-taupe">{t.care.zones}</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead>
                  <tr className="border-b border-espresso/15 text-start">
                    <th className="py-3 pe-4 text-start font-medium" scope="col">{t.care.zones}</th>
                    <th className="py-3 pe-4 text-start font-medium" scope="col">{t.care.rate}</th>
                    <th className="py-3 text-start font-medium" scope="col">{t.care.estimate}</th>
                  </tr>
                </thead>
                <tbody>
                  {shippingZones.map((z) => (
                    <tr key={z.id} className="border-b border-espresso/10">
                      <td className="py-3 pe-4">{l(z.name)}</td>
                      <td className="py-3 pe-4 text-stone">{z.rate === null ? t.common.pending : formatMoney(z.rate, locale)}</td>
                      <td className="py-3 text-stone">{z.estimate ? l(z.estimate) : t.common.pending}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
        {topic === "returns" && (
          <>
            <h2 className="font-display text-4xl text-espresso">{t.care.returnsTitle}</h2>
            <p className="mt-6">{t.care.returnsBody}</p>
          </>
        )}
        {topic === "contact" && (
          <>
            <h2 className="font-display text-4xl text-espresso">{t.care.contactTitle}</h2>
            <p className="mt-6">{t.care.contactBody}</p>
            <div className="mt-10 space-y-4">
              {contact.email ? (
                <p>
                  <span className="eyebrow me-4 text-taupe">{t.care.emailUs}</span>
                  <a href={`mailto:${contact.email}`} className="underline underline-offset-4">{contact.email}</a>
                </p>
              ) : null}
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-solid-dark">
                  <WhatsAppIcon className="size-4" /> {t.footer.whatsapp}
                </a>
              ) : null}
              {!contact.email && !wa && <p className="border-s-2 border-sand/60 ps-4 text-sm text-stone">{t.care.notSet}</p>}
            </div>
          </>
        )}
        {topic === "faq" && (
          <>
            <h2 className="font-display text-4xl text-espresso">{t.care.faqTitle}</h2>
            <dl className="mt-8 divide-y divide-espresso/10 border-y border-espresso/10">
              {t.care.faq.map(([q, a]) => (
                <div key={q} className="py-6">
                  <dt className="font-display text-xl text-espresso">{q}</dt>
                  <dd className="mt-2 text-sm">{a}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
        {topic === "privacy" && (
          <>
            <h2 className="font-display text-4xl text-espresso">{t.care.privacyTitle}</h2>
            <p className="mt-6">{t.care.privacyBody}</p>
          </>
        )}
        {topic === "terms" && (
          <>
            <h2 className="font-display text-4xl text-espresso">{t.care.termsTitle}</h2>
            <p className="mt-6">{t.care.termsBody}</p>
          </>
        )}
      </article>
    </div>
  );
}
