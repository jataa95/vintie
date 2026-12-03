"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { getProduct } from "@/lib/products";
import { formatNaira } from "@/lib/site";
import { actions, useStore, type BagLine } from "@/lib/store";
import { CloseIcon, MinusIcon, PlusIcon } from "./icons";

export function lineImage(line: BagLine) {
  const p = getProduct(line.slug);
  return p?.colours.find((c) => c.name === line.colour)?.images[0] ?? p?.colours[0].images[0] ?? "";
}

export function bagTotals(bag: BagLine[]) {
  let items = 0;
  let subtotal = 0;
  for (const l of bag) {
    const p = getProduct(l.slug);
    if (!p) continue;
    items += l.qty;
    subtotal += p.price * l.qty;
  }
  return { items, subtotal };
}

export function BagLines({ compact = false }: { compact?: boolean }) {
  const bag = useStore((s) => s.bag);
  return (
    <ul className="divide-y divide-line">
      {bag.map((line, i) => {
        const p = getProduct(line.slug);
        if (!p) return null;
        return (
          <li key={`${line.slug}-${line.colour}-${line.size}`} className="flex gap-4 py-4">
            <Link href={`/shop/${p.slug}`} onClick={() => actions.openBag(false)} className="shrink-0 bg-surface-2">
              <Image src={lineImage(line)} alt={`${p.name} in ${line.colour}`} width={84} height={112} className="h-28 w-[84px] object-cover" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{p.name}</p>
                  <p className="label mt-1 text-mute">
                    {line.colour} · {line.size}
                  </p>
                </div>
                <p className="font-mono text-sm tabular-nums">{formatNaira(p.price * line.qty)}</p>
              </div>
              <div className="mt-auto flex items-center justify-between pt-3">
                <div className="flex items-center border border-line">
                  <button type="button" className="grid size-8 place-items-center hover:text-red" onClick={() => actions.setQty(i, line.qty - 1)} aria-label="Decrease quantity">
                    <MinusIcon className="size-3.5" />
                  </button>
                  <span className="w-7 text-center font-mono text-sm tabular-nums" aria-live="polite">
                    {line.qty}
                  </span>
                  <button type="button" className="grid size-8 place-items-center hover:text-red" onClick={() => actions.setQty(i, line.qty + 1)} aria-label="Increase quantity">
                    <PlusIcon className="size-3.5" />
                  </button>
                </div>
                {!compact && (
                  <button type="button" onClick={() => actions.removeLine(i)} className="label text-mute underline-offset-4 hover:text-red hover:underline">
                    Remove
                  </button>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function BagDrawer() {
  const open = useStore((s) => s.bagOpen);
  const bag = useStore((s) => s.bag);
  const { items, subtotal } = bagTotals(bag);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const fn = (e: KeyboardEvent) => e.key === "Escape" && actions.openBag(false);
    window.addEventListener("keydown", fn);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", fn);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Your bag">
      <div className="absolute inset-0 animate-fade bg-black/70 backdrop-blur-sm" onClick={() => actions.openBag(false)} />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md animate-[rise_0.45s_var(--ease-out-soft)_both] flex-col border-l border-line bg-bg">
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <p className="display text-xl">
            Bag <span className="font-mono text-base font-medium text-red">[{items}]</span>
          </p>
          <button type="button" onClick={() => actions.openBag(false)} className="label -mr-2 inline-flex items-center gap-2 p-2 hover:text-red" aria-label="Close bag">
            Close <CloseIcon className="size-4" />
          </button>
        </div>

        {items === 0 ? (
          <div className="slats flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <p className="display text-4xl">Empty rail.</p>
            <p className="text-mute">Nothing in your bag yet. The polos are a good place to start.</p>
            <Link href="/shop" onClick={() => actions.openBag(false)} className="btn btn-solid mt-2">
              Shop the rail
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5">
              <BagLines />
            </div>
            <div className="space-y-4 border-t border-line bg-surface px-5 py-5">
              <div className="flex items-baseline justify-between">
                <span className="label text-mute">Subtotal</span>
                <span className="font-mono text-xl font-semibold tabular-nums">{formatNaira(subtotal)}</span>
              </div>
              <p className="text-xs text-mute">Free pick-up in Yaba. Delivery fees are confirmed on WhatsApp before you pay.</p>
              <Link href="/checkout" onClick={() => actions.openBag(false)} className="btn btn-red w-full">
                Checkout
              </Link>
              <button type="button" onClick={() => actions.openBag(false)} className="label w-full text-center text-mute hover:text-fg">
                Keep shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export function Toast() {
  const toast = useStore((s) => s.toast);
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => actions.clearToast(toast.id), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);
  if (!toast) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4" role="status" aria-live="polite">
      <p key={toast.id} className="label animate-[rise_0.4s_var(--ease-out-soft)_both] bg-fg px-5 py-3.5 text-bg shadow-2xl">
        {toast.message}
      </p>
    </div>
  );
}
