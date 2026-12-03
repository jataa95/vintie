"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { categoryLabel, type Product } from "@/lib/products";
import { formatNaira, site } from "@/lib/site";
import { actions, useStore } from "@/lib/store";
import { HeartIcon } from "./icons";

export function ProductCard({
  product,
  priority = false,
  sizes = "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw",
}: {
  product: Product;
  priority?: boolean;
  sizes?: string;
}) {
  const [colourIndex, setColourIndex] = useState(0);
  const saved = useStore((s) => s.saved.includes(product.slug));
  const colour = product.colours[colourIndex];
  const primary = colour.images[0];
  const secondary = colour.images[1] ?? product.colours[(colourIndex + 1) % product.colours.length]?.images[0];
  const href = `/shop/${product.slug}${colourIndex ? `?colour=${encodeURIComponent(colour.name)}` : ""}`;

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-surface">
        <Link href={href} aria-label={`${product.name}, ${colour.name}`} className="absolute inset-0">
          <Image
            src={primary}
            alt={`${product.name} in ${colour.name}`}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover transition duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
          />
          {secondary && secondary !== primary && (
            <Image
              src={secondary}
              alt=""
              fill
              sizes={sizes}
              className="object-cover opacity-0 transition duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        {product.badge && (
          <span className="label pointer-events-none absolute left-0 top-3 bg-red px-2 py-1 text-[0.6rem] text-white">{product.badge}</span>
        )}

        <button
          type="button"
          onClick={() => actions.toggleSaved(product.slug)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className={`absolute right-2 top-2 grid size-9 place-items-center bg-black/35 text-white backdrop-blur-md transition hover:bg-black/60 ${saved ? "text-red!" : ""}`}
        >
          <HeartIcon filled={saved} className="size-[17px]" />
        </button>

        {/* Quick add: pick a size straight from the grid. */}
        <div className="absolute inset-x-0 bottom-0 hidden translate-y-full bg-black/70 p-2 text-white backdrop-blur-md transition duration-300 ease-[var(--ease-out-soft)] group-focus-within:translate-y-0 group-hover:translate-y-0 md:block">
          <p className="label mb-1.5 flex justify-between px-0.5 text-[0.6rem] text-white/70">
            <span>Quick add</span>
            <span>{colour.name}</span>
          </p>
          <div className="grid grid-cols-4 gap-1">
            {site.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => actions.addToBag({ slug: product.slug, colour: colour.name, size })}
                className="h-8 border border-white/25 font-mono text-xs font-semibold transition hover:border-white hover:bg-white hover:text-black"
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
          <h3 className="truncate text-[0.95rem] font-semibold">
            <Link href={href} className="link-underline">
              {product.name}
            </Link>
          </h3>
          <p className="label mt-1 text-[0.65rem] text-mute">
            {categoryLabel(product.category)}
            {product.colours.length > 1 && ` · ${product.colours.length} colours`}
          </p>
        </div>
        <p className="shrink-0 font-mono text-sm tabular-nums">{formatNaira(product.price)}</p>
      </div>

      {product.colours.length > 1 && (
        <div className="mt-2.5 flex items-center gap-1.5" role="radiogroup" aria-label="Colour">
          {product.colours.map((c, i) => (
            <button
              key={c.name}
              type="button"
              role="radio"
              aria-checked={i === colourIndex}
              aria-label={c.name}
              title={c.name}
              onClick={() => setColourIndex(i)}
              className={`size-3.5 rounded-full transition ${i === colourIndex ? "ring-1 ring-fg ring-offset-2 ring-offset-bg" : "ring-1 ring-white/15"}`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      )}
    </article>
  );
}
