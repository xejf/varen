"use client";

import { AnimatePresence, m } from "motion/react";
import { useState } from "react";
import { Reveal, RevealLines } from "@/components/motion/Reveal";
import { ArrowIcon } from "@/components/ui/Icons";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { useI18n } from "@/lib/i18n/provider";

type Status = "idle" | "loading" | "success" | "not_configured" | "invalid" | "error";

export function Newsletter() {
  const { t, locale } = useI18n();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return setStatus("invalid");
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, locale }),
      });
      const data = (await res.json().catch(() => ({}))) as { status?: Status };
      setStatus(data.status ?? (res.ok ? "success" : "error"));
    } catch {
      setStatus("error");
    }
  }

  const message: Partial<Record<Status, string>> = {
    success: t.newsletter.success,
    not_configured: t.newsletter.notConfigured,
    invalid: t.newsletter.invalid,
    error: t.newsletter.error,
  };

  return (
    <section aria-labelledby="newsletter-title" className="bg-ivory-deep py-24 md:py-36">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <RevealLines lines={[t.newsletter.title]} className="font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02]" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md leading-relaxed text-ash">{t.newsletter.body}</p>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.15}>
          <form onSubmit={submit} noValidate>
            <label htmlFor="nl-email" className="eyebrow text-stone">
              {t.newsletter.label}
            </label>
            <div className="mt-4 flex items-center border-b border-obsidian/30 focus-within:border-obsidian">
              <input
                id="nl-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle" && status !== "loading") setStatus("idle");
                }}
                placeholder={t.newsletter.placeholder}
                aria-invalid={status === "invalid"}
                aria-describedby="nl-msg"
                className="min-h-14 w-0 min-w-0 flex-1 bg-transparent text-lg placeholder:text-stone focus:outline-none"
              />
              <button type="submit" disabled={status === "loading"} className="eyebrow inline-flex min-h-14 items-center gap-3 ps-4">
                {t.newsletter.submit}
                <ArrowIcon className="size-4" />
              </button>
            </div>
            <div id="nl-msg" aria-live="polite" className="min-h-12 pt-4">
              <AnimatePresence mode="wait">
                {message[status] && (
                  <m.p
                    key={status}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`text-sm ${status === "success" ? "text-obsidian" : status === "not_configured" ? "text-espresso" : "text-[#8a2a1a]"}`}
                  >
                    {message[status]}
                  </m.p>
                )}
              </AnimatePresence>
            </div>
            <p className="text-xs text-stone">
              {t.newsletter.consent}{" "}
              <LocaleLink href="/care/privacy" className="underline underline-offset-4">
                {t.footer.privacy}
              </LocaleLink>
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
