"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { formatNaira } from "@/lib/site";
import { ArrowIcon } from "./icons";

/** Henley colour switcher: swatch strip on top, big image, colour names as a typographic list. */
export function ColourStory({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const colour = product.colours[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div className="relative aspect-[4/5] overflow-hidden bg-surface lg:aspect-auto lg:min-h-[720px]">
        {product.colours.map((c, i) => (
          <Image
            key={c.name}
            src={c.images[0]}
            alt={`${product.name} in ${c.name}`}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className={`object-cover transition duration-700 ease-[var(--ease-out-soft)] ${i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 flex h-2">
          {product.colours.map((c, i) => (
            <span key={c.name} className={`flex-1 transition-all duration-500 ${i === active ? "h-2" : "h-1 self-end"}`} style={{ backgroundColor: c.hex }} />
          ))}
        </div>
        <span className="label absolute left-4 top-4 bg-bg/80 px-2 py-1 backdrop-blur">
          {String(active + 1).padStart(2, "0")} / {String(product.colours.length).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-col justify-between">
        <div>
          <p className="label text-mute">(04) Colour story</p>
          <h2 className="display mt-5 text-5xl sm:text-6xl xl:text-7xl">
            One henley.
            <br />
            <span className="text-mute">Five moods.</span>
          </h2>
          <p className="mt-6 max-w-md text-mute">{product.blurb} One for each day of the work week.</p>
        </div>

        <ul className="mt-10 border-t border-line" role="tablist" aria-label="Henley colours">
          {product.colours.map((c, i) => (
            <li key={c.name} className="border-b border-line">
              <button
                type="button"
                role="tab"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group flex w-full items-center gap-5 py-3.5 text-left"
              >
                <span className="label w-6 text-mute">0{i + 1}</span>
                <span className="size-5 rounded-full ring-1 ring-white/20" style={{ backgroundColor: c.hex }} />
                <span className={`display text-3xl transition sm:text-4xl ${i === active ? "text-fg" : "text-fg/25 group-hover:text-fg/60"}`}>{c.name}</span>
                <ArrowIcon className={`ml-auto size-5 transition ${i === active ? "translate-x-0 text-red opacity-100" : "-translate-x-2 opacity-0"}`} />
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Link href={`/shop/${product.slug}?colour=${encodeURIComponent(colour.name)}`} className="btn btn-solid">
            Shop {colour.name} · {formatNaira(product.price)}
          </Link>
        </div>
      </div>
    </div>
  );
}
