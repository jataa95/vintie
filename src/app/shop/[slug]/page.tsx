import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { categoryLabel, getProduct, products, relatedProducts } from "@/lib/products";
import { site } from "@/lib/site";
import { ProductView } from "./product-view";
import { RecentlyViewed } from "./recently-viewed";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: `${p.name}`,
    description: `${p.blurb} ₦${p.price.toLocaleString("en-NG")}. Sizes M–2XL. Available in ${p.colours.map((c) => c.name).join(", ")}.`,
    openGraph: { images: [{ url: p.colours[0].images[0], width: 1200, height: 1600, alt: p.name }] },
  };
}

export default async function ProductPage(props: PageProps<"/shop/[slug]">) {
  const { slug } = await props.params;
  const product = getProduct(slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProductGroup",
    name: product.name,
    description: product.description,
    brand: { "@type": "Brand", name: "Vintie" },
    productGroupID: product.slug,
    variesBy: ["https://schema.org/color", "https://schema.org/size"],
    hasVariant: product.colours.map((c) => ({
      "@type": "Product",
      name: `${product.name} – ${c.name}`,
      color: c.name,
      image: `${site.url}${c.images[0]}`,
      offers: {
        "@type": "Offer",
        price: product.price,
        priceCurrency: "NGN",
        availability: "https://schema.org/InStock",
        url: `${site.url}/shop/${product.slug}?colour=${encodeURIComponent(c.name)}`,
      },
    })),
  };

  return (
    <>
      <nav aria-label="Breadcrumb" className="mx-auto max-w-[1440px] px-4 pt-6 text-xs text-mute sm:px-6">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/shop" className="hover:text-ink">
              Shop
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href={`/shop?c=${product.category}`} className="hover:text-ink">
              {categoryLabel(product.category)}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-ink" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <ProductView product={product} />

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6">
          <p className="eyebrow text-red">Pairs well</p>
          <h2 className="display mt-3 text-5xl sm:text-6xl">You may also like</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4 lg:gap-x-4">
            {relatedProducts(product.slug).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <RecentlyViewed current={product.slug} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
