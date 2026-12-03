"use client";

import { createStore } from "./createStore";
import { getProductById } from "@/lib/data/products";
import { getBundle } from "@/lib/data/bundles";

export type ProductLine = { kind: "product"; key: string; productId: string; variantId: string; qty: number };
export type BundleLine = { kind: "bundle"; key: string; bundleId: string; items: string[]; qty: number };
export type CartLine = ProductLine | BundleLine;

type CartState = { lines: CartLine[]; open: boolean; lastAdded: string | null };

const store = createStore<CartState>({ lines: [], open: false, lastAdded: null }, "varen.cart.v1");

export const useCart = store.useStore;

const MAX_QTY = 10;

export const cart = {
  addProduct(productId: string, qty = 1, opts: { open?: boolean } = {}) {
    const p = getProductById(productId);
    if (!p) return;
    const variantId = p.variants[0].id;
    const key = `p:${variantId}`;
    store.set((s) => {
      const exists = s.lines.find((l) => l.key === key);
      const lines = exists
        ? s.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l))
        : [...s.lines, { kind: "product" as const, key, productId, variantId, qty: Math.min(MAX_QTY, qty) }];
      return { ...s, lines, open: opts.open ?? true, lastAdded: key };
    });
  },
  addBundle(bundleId: string, items: string[]) {
    const b = getBundle(bundleId);
    if (!b) return;
    const sorted = [...items].sort();
    const key = `b:${bundleId}:${sorted.join("+")}`;
    store.set((s) => {
      const exists = s.lines.find((l) => l.key === key);
      const lines = exists
        ? s.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + 1) } : l))
        : [...s.lines, { kind: "bundle" as const, key, bundleId, items: sorted, qty: 1 }];
      return { ...s, lines, open: true, lastAdded: key };
    });
  },
  setQty(key: string, qty: number) {
    store.set((s) => ({
      ...s,
      lines: qty <= 0 ? s.lines.filter((l) => l.key !== key) : s.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
    }));
  },
  remove(key: string) {
    store.set((s) => ({ ...s, lines: s.lines.filter((l) => l.key !== key) }));
  },
  clear() {
    store.set((s) => ({ ...s, lines: [] }));
  },
  open() {
    store.set((s) => ({ ...s, open: true }));
  },
  close() {
    store.set((s) => ({ ...s, open: false }));
  },
};

export function linePrice(l: CartLine): number {
  if (l.kind === "product") return getProductById(l.productId)?.price.AED ?? 0;
  return getBundle(l.bundleId)?.price.AED ?? 0;
}

export function cartTotals(lines: CartLine[]) {
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + linePrice(l) * l.qty, 0);
  return { count, subtotal };
}
