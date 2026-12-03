import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopGrid } from "./shop-grid";

export const metadata: Metadata = {
  title: "Shop menswear",
  description:
    "Shop Vintie polos, henleys, textured tees and layered sweatshirts. ₦35,000 a piece, sizes M to 2XL, nationwide delivery or free pick-up in Yaba, Lagos.",
};

export default function ShopPage() {
  return (
    <>
      <section className="slats border-b border-line">
        <div className="mx-auto max-w-[1440px] px-4 pb-10 pt-12 sm:px-6 lg:pt-16">
          <p className="eyebrow text-red">The rail</p>
          <h1 className="display mt-3 text-7xl sm:text-8xl lg:text-9xl">Shop</h1>
          <p className="mt-4 max-w-xl text-mute">
            Every piece is ₦35,000 and comes in M, L, XL and 2XL. Order here and confirm on WhatsApp, or pick up free from the store in Yaba.
          </p>
        </div>
      </section>
      <Suspense fallback={<div className="mx-auto h-[60vh] max-w-[1440px]" />}>
        <ShopGrid />
      </Suspense>
    </>
  );
}
