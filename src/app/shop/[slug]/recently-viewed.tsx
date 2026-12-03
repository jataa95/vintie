"use client";

import Image from "next/image";
import Link from "next/link";
import { getProduct } from "@/lib/products";
import { formatNaira } from "@/lib/site";
import { useStore } from "@/lib/store";

export function RecentlyViewed({ current }: { current: string }) {
  const recent = useStore((s) => s.recent);
  const items = recent
    .filter((s) => s !== current)
    .map(getProduct)
    .filter((p) => p !== undefined)
    .slice(0, 6);
  if (items.length === 0) return null;
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6">
      <p className="eyebrow text-mute">Recently viewed</p>
      <ul className="mt-5 flex gap-3 overflow-x-auto pb-2">
        {items.map((p) => (
          <li key={p.slug} className="w-36 shrink-0">
            <Link href={`/shop/${p.slug}`} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden bg-paper-2">
                <Image src={p.colours[0].images[0]} alt={p.name} fill sizes="144px" className="object-cover transition group-hover:scale-105" />
              </div>
              <p className="mt-2 truncate text-sm font-semibold">{p.name}</p>
              <p className="text-xs text-mute">{formatNaira(p.price)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
