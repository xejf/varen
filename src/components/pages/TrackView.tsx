"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/provider";

export function TrackView() {
  const { t, locale } = useI18n();
  const [order, setOrder] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <form
      className="max-w-xl"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!order.trim() || !email.trim()) return setMsg(t.track.required);
        setLoading(true);
        try {
          const res = await fetch("/api/orders/track", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ order, email, locale }),
          });
          const data = (await res.json()) as { status: string; message?: string };
          setMsg(data.status === "not_configured" ? t.track.notConfigured : (data.message ?? t.checkout.failed));
        } catch {
          setMsg(t.checkout.failed);
        } finally {
          setLoading(false);
        }
      }}
    >
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow text-taupe">{t.track.order}</span>
          <input value={order} onChange={(e) => setOrder(e.target.value)} className="mt-3 min-h-12 w-full border-b border-espresso/30 bg-transparent text-lg focus:border-espresso focus:outline-none" />
        </label>
        <label className="block">
          <span className="eyebrow text-taupe">{t.track.email}</span>
          <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-3 min-h-12 w-full border-b border-espresso/30 bg-transparent text-lg focus:border-espresso focus:outline-none" />
        </label>
      </div>
      <button type="submit" disabled={loading} className="btn btn-solid-dark mt-10">
        {t.track.submit}
      </button>
      <p role="status" aria-live="polite" className="mt-6 min-h-6 text-sm leading-relaxed text-stone">
        {msg}
      </p>
    </form>
  );
}
