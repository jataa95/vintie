"use client";

import Link from "next/link";
import { HeartIcon, WhatsAppIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { getProduct } from "@/lib/products";
import { whatsappLink } from "@/lib/site";
import { useStore } from "@/lib/store";

export function SavedGrid() {
  const saved = useStore((s) => s.saved);
  const items = saved.map(getProduct).filter((p) => p !== undefined);

  if (items.length === 0) {
    return (
      <div className="slats mt-10 flex flex-col items-center gap-5 border border-line py-24 text-center">
        <HeartIcon className="size-8 text-red" />
        <p className="display text-3xl sm:text-4xl">Nothing saved yet.</p>
        <p className="max-w-sm text-mute">Tap the heart on any piece to keep it here. Your saved items stay on this device.</p>
        <Link href="/shop" className="btn btn-solid mt-2">
          Browse the shop
        </Link>
      </div>
    );
  }

  const shareMsg = `Hi Vintie, I'm interested in: ${items.map((p) => p.name).join(", ")}. Are they available in my size?`;

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
        <p className="label text-mute">
          {items.length} saved {items.length === 1 ? "piece" : "pieces"}
        </p>
        <a href={whatsappLink(shareMsg)} target="_blank" rel="noreferrer" className="label inline-flex items-center gap-2 hover:text-red">
          <WhatsAppIcon className="size-4" /> Ask about all of these
        </a>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-3 lg:gap-x-4 xl:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </>
  );
}
