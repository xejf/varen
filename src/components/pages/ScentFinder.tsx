"use client";

import { AnimatePresence, m } from "motion/react";
import { useState } from "react";
import { ProductStage } from "@/components/art/ProductStage";
import { SmokeTexture } from "@/components/art/Textures";
import { Monogram } from "@/components/brand/Wordmark";
import { LocaleLink } from "@/components/ui/LocaleLink";
import { Price } from "@/components/ui/Price";
import { ArrowIcon } from "@/components/ui/Icons";
import { EASE } from "@/components/motion/ease";
import { useI18n } from "@/lib/i18n/provider";
import { familyIds, allNotes } from "@/lib/data/products";
import { recommend, type Answers, type Reason } from "@/lib/quiz";
import { cart } from "@/lib/state/cart";
import { fmt } from "@/lib/i18n";

type Option = { value: string; label: string; desc?: string };

export function ScentFinder() {
  const { t, l } = useI18n();
  const [step, setStep] = useState(-1); // -1 intro, 0..4 questions, 5 result
  const [answers, setAnswers] = useState<Answers>({});
  const [dirn, setDirn] = useState(1);

  const questions: { key: keyof Answers; q: string; options: Option[] }[] = [
    { key: "family", q: t.finder.q1, options: familyIds.map((f) => ({ value: f, label: t.families[f] })) },
    {
      key: "personality",
      q: t.finder.q2,
      options: (["leader", "free", "romantic", "classic", "enigmatic"] as const).map((p) => ({
        value: p,
        label: t.finder[`p_${p}`],
        desc: t.finder[`p_${p}D`],
      })),
    },
    {
      key: "occasion",
      q: t.finder.q3,
      options: (["day", "evening", "night", "everyday"] as const).map((o) => ({ value: o, label: t.finder[`o_${o}`], desc: t.finder[`o_${o}D`] })),
    },
    {
      key: "temperature",
      q: t.finder.q4,
      options: (["fresh", "balanced", "warm"] as const).map((o) => ({ value: o, label: t.finder[`t_${o}`], desc: t.finder[`t_${o}D`] })),
    },
    {
      key: "intensity",
      q: t.finder.q5,
      options: (["subtle", "moderate", "intense"] as const).map((o) => ({ value: o, label: t.finder[`i_${o}`], desc: t.finder[`i_${o}D`] })),
    },
  ];
  const total = questions.length;

  const go = (n: number) => {
    setDirn(n > step ? 1 : -1);
    setStep(n);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const choose = (key: keyof Answers, value: string) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    window.setTimeout(() => go(step + 1), 280);
  };

  const results = step >= total ? recommend(answers) : [];
  const [best, ...alts] = results;

  const reasonText = (r: Reason) => {
    switch (r) {
      case "family":
        return fmt(t.finder.reasonFamily, { family: t.families[answers.family!] });
      case "temperature":
        return fmt(t.finder.reasonTemp, { temp: t.finder[answers.temperature!] });
      case "intensity":
        return fmt(t.finder.reasonIntensity, { intensity: t.finder[answers.intensity!] });
      case "personality":
        return fmt(t.finder.reasonPersonality, { personality: t.finder[`p_${answers.personality!}`] });
      case "occasion":
        return t.finder.reasonOccasion;
    }
  };

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d * 40 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d * -40 }),
  };

  return (
    <section className="grain relative min-h-[100svh] overflow-hidden bg-obsidian text-ivory">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-30 mix-blend-screen motion-safe:animate-[haze_18s_ease-in-out_infinite]">
        <SmokeTexture className="size-full" seed={22} />
      </div>
      <div className="container-x relative z-[2] flex min-h-[100svh] flex-col pb-16 pt-[calc(var(--header-h)+3rem)]">
        {/* progress */}
        {step >= 0 && step < total && (
          <div className="mb-12">
            <div className="flex items-center justify-between">
              <button type="button" onClick={() => go(step - 1)} className="eyebrow inline-flex min-h-11 items-center gap-2 text-ivory/60 hover:text-ivory">
                <ArrowIcon className="size-4 rotate-180" /> {t.finder.back}
              </button>
              <span className="eyebrow text-ivory/60" aria-live="polite">
                {fmt(t.finder.step, { n: step + 1, t: total })}
              </span>
            </div>
            <div className="mt-4 h-px w-full bg-ivory/15" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={step + 1}>
              <m.div className="h-px bg-bronze" animate={{ width: `${((step + 1) / total) * 100}%` }} transition={{ duration: 0.8, ease: EASE.out }} />
            </div>
          </div>
        )}

        <div className="flex flex-1 flex-col justify-center">
          <AnimatePresence mode="wait" custom={dirn}>
            {step === -1 && (
              <m.div key="intro" custom={dirn} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.7, ease: EASE.out }} className="mx-auto max-w-3xl text-center">
                <Monogram className="mx-auto h-10 w-auto text-bronze" />
                <p className="eyebrow mt-8 text-bronze">{t.finder.eyebrow}</p>
                <h1 className="font-display mt-6 text-[clamp(3rem,8vw,6.5rem)] leading-[0.98]">{t.finder.title}</h1>
                <p className="mx-auto mt-8 max-w-md leading-relaxed text-ivory/65">{t.finder.intro}</p>
                <button type="button" onClick={() => go(0)} className="btn btn-solid-light mt-12">
                  {t.finder.start} <ArrowIcon className="size-4" />
                </button>
              </m.div>
            )}

            {step >= 0 && step < total && (
              <m.fieldset
                key={`q${step}`}
                custom={dirn}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: EASE.out }}
                className="mx-auto w-full max-w-4xl"
              >
                <legend className="font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.05]">{questions[step].q}</legend>
                <div className={`mt-12 grid gap-3 ${questions[step].options.length > 4 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}>
                  {questions[step].options.map((o, i) => {
                    const selected = answers[questions[step].key] === o.value;
                    return (
                      <m.button
                        key={o.value}
                        type="button"
                        onClick={() => choose(questions[step].key, o.value)}
                        aria-pressed={selected}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: EASE.out }}
                        className={`group relative min-h-20 border px-6 py-5 text-start transition-colors duration-500 ${selected ? "border-bronze bg-ivory/[.06]" : "border-ivory/15 hover:border-ivory/50"}`}
                      >
                        <span className="font-display block text-2xl">{o.label}</span>
                        {o.desc && <span className="mt-1.5 block text-sm text-ivory/55">{o.desc}</span>}
                        <span className="absolute end-5 top-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-500 group-hover:opacity-60">
                          <ArrowIcon className="size-4" />
                        </span>
                      </m.button>
                    );
                  })}
                </div>
              </m.fieldset>
            )}

            {step >= total && best && (
              <m.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="w-full">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                  <m.div
                    className="lg:col-span-6"
                    initial={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    transition={{ duration: 1.6, ease: EASE.out }}
                  >
                    <ProductStage product={best.product} view="arch" className="aspect-[4/5] w-full" />
                  </m.div>
                  <div className="lg:col-span-5 lg:col-start-8">
                    <m.p className="eyebrow text-bronze" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                      {t.finder.resultEyebrow}
                    </m.p>
                    <m.p className="mt-5 text-ivory/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
                      {t.finder.resultIntro}
                    </m.p>
                    <m.h1
                      className="font-display mt-3 text-[clamp(3rem,7vw,5.6rem)] leading-[0.98]"
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7, duration: 1.2, ease: EASE.out }}
                    >
                      {l(best.product.name)}
                    </m.h1>
                    <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.8 }}>
                      <p className="font-display mt-4 text-xl italic text-ivory/70 rtl:not-italic">{l(best.product.tagline)}</p>
                      <p className="mt-5 text-sm text-ivory/55">{allNotes(best.product).map((n) => l(n.name)).join(" · ")}</p>
                      <Price price={best.product.price} className="mt-3 block text-lg" />
                      {best.reasons.length > 0 && (
                        <div className="mt-8 border-t border-ivory/10 pt-6">
                          <p className="eyebrow text-ivory/50">{t.finder.why}</p>
                          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ivory/80">
                            {best.reasons.slice(0, 3).map((r) => (
                              <li key={r} className="flex gap-3">
                                <span className="mt-2 size-1 shrink-0 rotate-45 bg-bronze" aria-hidden />
                                {reasonText(r)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <button type="button" onClick={() => cart.addProduct(best.product.id)} className="btn btn-solid-light">
                          {t.finder.add}
                        </button>
                        <LocaleLink href={`/product/${best.product.slug}`} className="btn btn-ghost-light">
                          {fmt(t.finder.view, { name: l(best.product.name) })}
                        </LocaleLink>
                      </div>
                    </m.div>
                  </div>
                </div>

                <m.div className="mt-20 border-t border-ivory/10 pt-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 1 }}>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="eyebrow text-ivory/60">{t.finder.alt}</p>
                    <button type="button" onClick={() => { setAnswers({}); go(-1); }} className="eyebrow link-line">
                      {t.finder.restart}
                    </button>
                  </div>
                  <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {alts.slice(0, 2).map(({ product: p }) => (
                      <li key={p.id}>
                        <LocaleLink href={`/product/${p.slug}`} className="group flex items-center gap-5 border border-ivory/10 p-3 transition-colors hover:border-ivory/40">
                          <span className="relative size-20 shrink-0 overflow-hidden">
                            <ProductStage product={p} className="size-full" />
                          </span>
                          <span className="flex-1">
                            <span className="eyebrow block text-ivory/50">N° {p.number}</span>
                            <span className="font-display mt-1 block text-xl">{l(p.name)}</span>
                          </span>
                          <ArrowIcon className="me-3 size-4 opacity-40 transition-all group-hover:opacity-100" />
                        </LocaleLink>
                      </li>
                    ))}
                  </ul>
                </m.div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
