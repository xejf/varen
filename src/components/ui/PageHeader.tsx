"use client";

import { Reveal, RevealLines } from "@/components/motion/Reveal";

export function PageHeader({
  eyebrow,
  title,
  intro,
  tone = "light",
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  children?: React.ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <header className={`${dark ? "grain bg-obsidian text-ivory" : "paper"} relative pb-14 pt-[calc(var(--header-h)+4rem)] md:pb-20 md:pt-[calc(var(--header-h)+6rem)]`}>
      <div className="container-x relative z-[2]">
        {eyebrow && (
          <Reveal>
            <p className={`eyebrow ${dark ? "text-bronze" : "text-bronze-deep"}`}>{eyebrow}</p>
          </Reveal>
        )}
        <RevealLines as="h1" immediate lines={[title]} className="font-display mt-5 max-w-4xl text-[clamp(2.8rem,7vw,6rem)] leading-[0.98] text-balance" />
        {intro && (
          <Reveal delay={0.15}>
            <p className={`mt-6 max-w-xl leading-relaxed ${dark ? "text-ivory/65" : "text-ash"}`}>{intro}</p>
          </Reveal>
        )}
        {children}
      </div>
    </header>
  );
}
