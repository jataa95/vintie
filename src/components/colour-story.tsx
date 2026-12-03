"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { formatNaira } from "@/lib/site";

export function ColourStory({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const colour = product.colours[active];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
      <div className="order-2 lg:order-1">
        <p className="eyebrow text-red">Colour story</p>
        <h2 className="display mt-4 text-6xl sm:text-7xl lg:text-8xl">
          One henley.
          <br />
          <span className="font-serif text-[0.85em] font-normal normal-case italic tracking-normal">five moods.</span>
        </h2>
        <p className="mt-6 max-w-md text-mute">{product.blurb} Pick a colour for each day of the work week.</p>

        <ul className="mt-10 divide-y divide-line border-y border-line" role="tablist" aria-label="Henley colours">
          {product.colours.map((c, i) => (
            <li key={c.name}>
              <button
                type="button"
                role="tab"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group flex w-full items-center gap-4 py-3.5 text-left"
              >
                <span className="size-6 rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
                <span className={`display text-3xl transition ${i === active ? "text-ink" : "text-ink/30 group-hover:text-ink/60"}`}>
                  {c.name}
                </span>
                <span className={`ml-auto text-xs uppercase tracking-widest transition ${i === active ? "text-red opacity-100" : "opacity-0"}`}>
                  0{i + 1} / 0{product.colours.length}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href={`/shop/${product.slug}?colour=${encodeURIComponent(colour.name)}`} className="btn btn-ink">
            Shop {colour.name} · {formatNaira(product.price)}
          </Link>
        </div>
      </div>

      <div className="relative order-1 aspect-[3/4] overflow-hidden bg-paper-2 lg:order-2">
        {product.colours.map((c, i) => (
          <Image
            key={c.name}
            src={c.images[0]}
            alt={`${product.name} in ${c.name}`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={`object-cover transition duration-700 ease-[var(--ease-out-soft)] ${i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
          />
        ))}
        <span className="eyebrow absolute bottom-4 left-4 bg-white px-3 py-1.5">{colour.name}</span>
      </div>
    </div>
  );
}
