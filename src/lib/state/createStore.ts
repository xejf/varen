"use client";

import { useSyncExternalStore } from "react";

/**
 * Minimal external store with optional localStorage persistence.
 * Server snapshot is always the initial state, so SSR markup is stable and the
 * persisted value is applied right after hydration.
 */
export function createStore<T>(initial: T, persistKey?: string) {
  let state = initial;
  let hydrated = false;
  const listeners = new Set<() => void>();

  const hydrate = () => {
    if (hydrated || typeof window === "undefined") return;
    hydrated = true;
    if (!persistKey) return;
    try {
      const raw = window.localStorage.getItem(persistKey);
      if (raw) state = { ...initial, ...JSON.parse(raw) };
    } catch {
      /* ignore corrupted storage */
    }
    window.addEventListener("storage", (e) => {
      if (e.key !== persistKey || !e.newValue) return;
      try {
        state = { ...initial, ...JSON.parse(e.newValue) };
        listeners.forEach((l) => l());
      } catch {}
    });
  };

  const get = () => {
    hydrate();
    return state;
  };

  const set = (next: T | ((s: T) => T)) => {
    hydrate();
    state = typeof next === "function" ? (next as (s: T) => T)(state) : next;
    if (persistKey) {
      try {
        window.localStorage.setItem(persistKey, JSON.stringify(state));
      } catch {}
    }
    listeners.forEach((l) => l());
  };

  const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  };

  function useStore(): T;
  function useStore<S>(selector: (s: T) => S): S;
  function useStore<S>(selector?: (s: T) => S) {
    const sel = selector ?? ((s: T) => s as unknown as S);
    return useSyncExternalStore(
      subscribe,
      () => sel(get()),
      () => sel(initial),
    );
  }

  return { get, set, subscribe, useStore };
}
