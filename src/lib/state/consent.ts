"use client";

import { createStore } from "./createStore";

export type ConsentState = { decided: boolean; analytics: boolean; marketing: boolean; reopen: boolean };
const store = createStore<ConsentState>(
  { decided: false, analytics: false, marketing: false, reopen: false },
  "varen.consent.v1",
);
export const useConsent = store.useStore;
export const consent = {
  acceptAll: () => store.set({ decided: true, analytics: true, marketing: true, reopen: false }),
  essentialOnly: () => store.set({ decided: true, analytics: false, marketing: false, reopen: false }),
  reopen: () => store.set((s) => ({ ...s, reopen: true })),
};
