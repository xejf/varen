"use client";

import { createStore } from "./createStore";

type UI = { search: boolean; menu: boolean };
const store = createStore<UI>({ search: false, menu: false });
export const useUI = store.useStore;
export const ui = {
  openSearch: () => store.set((s) => ({ ...s, search: true, menu: false })),
  closeSearch: () => store.set((s) => ({ ...s, search: false })),
  openMenu: () => store.set((s) => ({ ...s, menu: true })),
  closeMenu: () => store.set((s) => ({ ...s, menu: false })),
};
