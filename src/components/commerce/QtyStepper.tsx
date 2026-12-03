"use client";

import { MinusIcon, PlusIcon } from "@/components/ui/Icons";
import { useI18n } from "@/lib/i18n/provider";

export function QtyStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  size = "md",
  id,
  allowZero = false,
}: {
  allowZero?: boolean;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  id?: string;
}) {
  const { t } = useI18n();
  const h = size === "sm" ? "h-10" : "h-[3.25rem]";
  const w = size === "sm" ? "w-10" : "w-12";
  return (
    <div className={`inline-flex items-center border border-espresso/20 ${h}`} role="group" aria-label={t.product.quantity}>
      <button
        type="button"
        className={`grid ${w} h-full place-items-center transition-opacity disabled:opacity-30`}
        onClick={() => onChange(Math.max(allowZero ? 0 : min, value - 1))}
        aria-label={t.product.decrease}
        disabled={value <= (allowZero ? 0 : min)}
      >
        <MinusIcon className="size-4" />
      </button>
      <output id={id} aria-live="polite" className="min-w-8 text-center text-sm tabular-nums">
        {value}
      </output>
      <button
        type="button"
        className={`grid ${w} h-full place-items-center transition-opacity disabled:opacity-30`}
        onClick={() => onChange(Math.min(max, value + 1))}
        aria-label={t.product.increase}
        disabled={value >= max}
      >
        <PlusIcon className="size-4" />
      </button>
    </div>
  );
}
