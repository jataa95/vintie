"use client";

import { useRef } from "react";
import type { Product } from "@/lib/products";
import { ArrowIcon, ArrowLeftIcon } from "./icons";
import { ProductCard } from "./product-card";

/** Horizontally scrolling row of product cards with arrow controls. */
export function ProductRail({ products, label }: { products: Product[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);

  function scroll(dir: 1 | -1) {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <div>
      <div className="mb-6 flex justify-end gap-2">
        <button type="button" onClick={() => scroll(-1)} className="grid size-11 place-items-center border border-line-strong transition hover:bg-fg hover:text-bg" aria-label={`Scroll ${label} back`}>
          <ArrowLeftIcon />
        </button>
        <button type="button" onClick={() => scroll(1)} className="grid size-11 place-items-center border border-line-strong transition hover:bg-fg hover:text-bg" aria-label={`Scroll ${label} forward`}>
          <ArrowIcon />
        </button>
      </div>
      <ul
        ref={track}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:-mx-10 lg:scroll-px-10 lg:gap-4 lg:px-10"
        aria-label={label}
      >
        {products.map((p) => (
          <li key={p.slug} className="w-[68vw] shrink-0 snap-start sm:w-[40vw] lg:w-[23vw] 2xl:w-[340px]">
            <ProductCard product={p} sizes="(min-width: 1024px) 23vw, (min-width: 640px) 40vw, 68vw" />
          </li>
        ))}
      </ul>
    </div>
  );
}
