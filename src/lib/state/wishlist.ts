"use client";

import { createStore } from "./createStore";

const store = createStore<{ ids: string[] }>({ ids: [] }, "varen.wishlist.v1");

export const useWishlist = store.useStore;

export const wishlist = {
  toggle(id: string) {
    store.set((s) => ({ ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id] }));
  },
  has: (id: string) => store.get().ids.includes(id),
};
