"use client";

import { AnimatePresence, m } from "motion/react";
import { useEffect, useState } from "react";
import { EASE } from "@/components/motion/ease";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { useI18n } from "@/lib/i18n/provider";
import { consent, useConsent } from "@/lib/state/consent";

/** Quiet, non-blocking consent card. No tracking loads until "Accept". */
export function ConsentBanner() {
  const { t } = useI18n();
  const decided = useConsent((s) => s.decided);
  const reopen = useConsent((s) => s.reopen);
  const [ready, setReady] = useState(false);

  // Never compete with the hero's first impression: appear after the visitor
  // starts exploring (first scroll) or after a calm pause.
  useEffect(() => {
    const go = () => setReady(true);
    const id = window.setTimeout(go, 9000);
    const onScroll = () => window.scrollY > 400 && go();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const show = (ready && !decided) || reopen;

  return (
    <AnimatePresence>
      {show && (
        <m.aside
          role="region"
          aria-label={t.consent.title}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.8, ease: EASE.out }}
          className="fixed inset-x-3 bottom-[calc(var(--tabbar-h)+0.75rem)] z-[60] rounded-3xl border border-cream/10 bg-espresso p-5 text-cream shadow-2xl sm:inset-x-auto sm:start-6 sm:bottom-6 sm:max-w-sm sm:p-6"
        >
          <p className="eyebrow text-sand">{t.consent.title}</p>
          <p className="mt-2.5 text-[13px] leading-relaxed text-cream/75 sm:text-sm">
            {t.consent.body}{" "}
            <LocaleLink href="/care/privacy" className="underline underline-offset-4">
              {t.footer.privacy}
            </LocaleLink>
          </p>
          <div className="mt-4 flex gap-2 sm:gap-3">
            <button type="button" onClick={consent.acceptAll} className="btn btn-solid-light min-h-11 flex-1 px-3">
              {t.consent.accept}
            </button>
            <button type="button" onClick={consent.essentialOnly} className="btn btn-ghost-light min-h-11 flex-1 px-3">
              {t.consent.reject}
            </button>
          </div>
        </m.aside>
      )}
    </AnimatePresence>
  );
}
