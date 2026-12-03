"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { categoryLabel, type Product } from "@/lib/products";
import { formatNaira, site } from "@/lib/site";
import { actions, useStore } from "@/lib/store";
import { HeartIcon } from "./icons";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const [colourIndex, setColourIndex] = useState(0);
  const saved = useStore((s) => s.saved.includes(product.slug));
  const colour = product.colours[colourIndex];
  const primary = colour.images[0];
  const secondary = colour.images[1] ?? product.colours[(colourIndex + 1) % product.colours.length]?.images[0];
  const href = `/shop/${product.slug}${colourIndex ? `?colour=${encodeURIComponent(colour.name)}` : ""}`;

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-paper-2">
        <Link href={href} aria-label={`${product.name}, ${colour.name}`} className="absolute inset-0">
          <Image
            src={primary}
            alt={`${product.name} in ${colour.name}`}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover transition duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
          />
          {secondary && secondary !== primary && (
            <Image
              src={secondary}
              alt=""
              fill
              sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover opacity-0 transition duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        {product.badge && (
          <span className="eyebrow pointer-events-none absolute left-3 top-3 bg-white px-2 py-1 text-[0.6rem]">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => actions.toggleSaved(product.slug)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className={`absolute right-2 top-2 grid size-9 place-items-center rounded-full bg-white/85 backdrop-blur transition hover:bg-white ${saved ? "text-red" : "text-ink"}`}
        >
          <HeartIcon filled={saved} className="size-[18px]" />
        </button>

        {/* Quick add: pick a size straight from the grid. */}
        <div className="absolute inset-x-2 bottom-2 hidden translate-y-2 bg-white/95 p-2 opacity-0 backdrop-blur transition duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 md:block">
          <p className="eyebrow mb-1.5 text-center text-[0.6rem] text-mute">Quick add · {colour.name}</p>
          <div className="grid grid-cols-4 gap-1">
            {site.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => actions.addToBag({ slug: product.slug, colour: colour.name, size })}
                className="h-8 border border-line text-xs font-semibold transition hover:border-ink hover:bg-ink hover:text-white"
                aria-label={`Add ${product.name}, ${colour.name}, size ${size} to bag`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-start justify-between gap-3 pt-3">
        <div className="min-w-0">
          <p className="eyebrow text-[0.6rem] text-mute">{categoryLabel(product.category)}</p>
          <h3 className="mt-1 truncate font-semibold">
            <Link href={href} className="link-underline">
              {product.name}
            </Link>
          </h3>
        </div>
        <p className="shrink-0 font-semibold tabular-nums">{formatNaira(product.price)}</p>
      </div>

      {product.colours.length > 1 && (
        <div className="mt-2 flex items-center gap-1.5" role="radiogroup" aria-label="Colour">
          {product.colours.map((c, i) => (
            <button
              key={c.name}
              type="button"
              role="radio"
              aria-checked={i === colourIndex}
              aria-label={c.name}
              title={c.name}
              onClick={() => setColourIndex(i)}
              className={`size-4 rounded-full border transition ${i === colourIndex ? "ring-1 ring-ink ring-offset-2 ring-offset-paper" : "border-black/15"}`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
          <span className="ml-1 text-xs text-mute">{product.colours.length} colours</span>
        </div>
      )}
    </article>
  );
}
