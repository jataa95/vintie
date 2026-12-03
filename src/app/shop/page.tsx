import type { Metadata } from "next";
import { Suspense } from "react";
import { products } from "@/lib/products";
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
        <div className="mx-auto grid max-w-[1600px] gap-8 px-4 pb-10 pt-14 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-10 lg:pb-14 lg:pt-20">
          <div>
            <p className="label text-mute">Vintie / Shop</p>
            <h1 className="display mt-5 text-[18vw] sm:text-[8rem] lg:text-[10rem]">
              The rail<span className="text-red">.</span>
            </h1>
          </div>
          <dl className="grid grid-cols-3 gap-6 font-mono text-sm lg:text-right">
            <div>
              <dt className="label text-mute">Styles</dt>
              <dd className="mt-1 text-lg">{products.length}</dd>
            </div>
            <div>
              <dt className="label text-mute">Each</dt>
              <dd className="mt-1 text-lg">₦35,000</dd>
            </div>
            <div>
              <dt className="label text-mute">Sizes</dt>
              <dd className="mt-1 text-lg">M–2XL</dd>
            </div>
          </dl>
        </div>
      </section>
      <Suspense fallback={<div className="mx-auto h-[60vh] max-w-[1600px]" />}>
        <ShopGrid />
      </Suspense>
    </>
  );
}
