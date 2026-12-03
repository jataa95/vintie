import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/icons";
import { ProductRail } from "@/components/product-rail";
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
      <nav aria-label="Breadcrumb" className="label mx-auto max-w-[1600px] px-4 py-4 text-mute sm:px-6 lg:px-10">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/shop" className="hover:text-fg">
              Shop
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href={`/shop?c=${product.category}`} className="hover:text-fg">
              {categoryLabel(product.category)}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-fg" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <ProductView product={product} />

      <section className="border-t border-line py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label text-mute">Pairs well</p>
              <h2 className="display mt-5 text-4xl sm:text-6xl">You may also like</h2>
            </div>
            <Link href="/shop" className="label link-underline inline-flex items-center gap-2 pb-1">
              Shop all <ArrowIcon />
            </Link>
          </div>
          <div className="mt-4">
            <ProductRail products={relatedProducts(product.slug)} label="Related products" />
          </div>
        </div>
      </section>

      <RecentlyViewed current={product.slug} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
