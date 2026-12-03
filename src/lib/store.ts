"use client";

import { useSyncExternalStore } from "react";
import type { Size } from "./site";

export type BagLine = {
  slug: string;
  colour: string;
  size: Size;
  qty: number;
};

type Persisted = {
  bag: BagLine[];
  saved: string[];
  recent: string[];
};

type State = Persisted & {
  bagOpen: boolean;
  toast: { id: number; message: string } | null;
};

const KEY = "vintie:v1";

const EMPTY: State = { bag: [], saved: [], recent: [], bagOpen: false, toast: null };

let state: State | null = null;
const listeners = new Set<() => void>();

function load(): State {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { ...EMPTY };
    const parsed = JSON.parse(raw) as Partial<Persisted>;
    return {
      ...EMPTY,
      bag: Array.isArray(parsed.bag) ? parsed.bag : [],
      saved: Array.isArray(parsed.saved) ? parsed.saved : [],
      recent: Array.isArray(parsed.recent) ? parsed.recent : [],
    };
  } catch {
    return { ...EMPTY };
  }
}

function current(): State {
  if (state === null) state = load();
  return state;
}

function set(next: Partial<State>) {
  state = { ...current(), ...next };
  try {
    const { bag, saved, recent } = state;
    window.localStorage.setItem(KEY, JSON.stringify({ bag, saved, recent }));
  } catch {
    /* storage may be unavailable (private mode) */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = load();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useStore<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(current()),
    () => selector(EMPTY),
  );
}

let toastId = 0;

export const actions = {
  addToBag(line: Omit<BagLine, "qty">, qty = 1) {
    const bag = [...current().bag];
    const i = bag.findIndex((l) => l.slug === line.slug && l.colour === line.colour && l.size === line.size);
    if (i >= 0) bag[i] = { ...bag[i], qty: Math.min(bag[i].qty + qty, 20) };
    else bag.push({ ...line, qty });
    set({ bag, bagOpen: true });
  },
  setQty(index: number, qty: number) {
    const bag = [...current().bag];
    if (!bag[index]) return;
    if (qty <= 0) bag.splice(index, 1);
    else bag[index] = { ...bag[index], qty: Math.min(qty, 20) };
    set({ bag });
  },
  removeLine(index: number) {
    const bag = current().bag.filter((_, i) => i !== index);
    set({ bag });
  },
  clearBag() {
    set({ bag: [] });
  },
  openBag(open: boolean) {
    set({ bagOpen: open });
  },
  toggleSaved(slug: string) {
    const saved = current().saved;
    const isSaved = saved.includes(slug);
    set({
      saved: isSaved ? saved.filter((s) => s !== slug) : [slug, ...saved],
      toast: { id: ++toastId, message: isSaved ? "Removed from saved" : "Saved for later" },
    });
  },
  viewed(slug: string) {
    const recent = [slug, ...current().recent.filter((s) => s !== slug)].slice(0, 8);
    if (recent.join() !== current().recent.join()) set({ recent });
  },
  toast(message: string) {
    set({ toast: { id: ++toastId, message } });
  },
  clearToast(id: number) {
    if (current().toast?.id === id) set({ toast: null });
  },
};
