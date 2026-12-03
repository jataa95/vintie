import Image from "next/image";
import Link from "next/link";
import { ColourStory } from "@/components/colour-story";
import { HeroReel } from "@/components/hero-reel";
import { ArrowIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { ProductRail } from "@/components/product-rail";
import { HoursTable, StoreStatus } from "@/components/store-status";
import { categories, categoryCount, categoryImage, getProduct, products } from "@/lib/products";
import { formatNaira, site, whatsappLink } from "@/lib/site";

const ticker = ["₦35,000 every piece", "Sizes M–2XL", "Free pick-up in Yaba", "Nationwide delivery", "Retail & wholesale", "Open 7 days"];

const closeUps = [
  { src: "/media/products/jacquard-tee-taupe-detail.webp", title: "Woven dash", body: "Jacquard Dash Tee", href: "/shop/jacquard-dash-tee" },
  { src: "/media/products/textured-polo-mauve-detail.webp", title: "Fine stripe + snaps", body: "Textured Snap Polo", href: "/shop/textured-snap-polo" },
  { src: "/media/products/waffle-polo-sky-detail.webp", title: "Micro waffle", body: "Waffle Snap Polo", href: "/shop/waffle-snap-polo" },
  { src: "/media/products/ribbed-tee-cream-detail.webp", title: "Horizontal rib", body: "Ribbed Crew Tee", href: "/shop/ribbed-crew-tee" },
];

export default function Home() {
  const ranked = [...products].sort((a, b) => a.rank - b.rank);
  const henley = getProduct("everyday-henley")!;
  const jacquard = getProduct("jacquard-dash-tee")!;

  return (
    <>
      <HeroReel />

      {/* TICKER */}
      <div className="overflow-hidden bg-red py-3 text-white" aria-label="Store highlights">
        <ul className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <li key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {ticker.map((t) => (
                <span key={t} className="label flex items-center gap-8 pr-8 text-[0.75rem]">
                  {t} <span className="size-1.5 bg-white" />
                </span>
              ))}
            </li>
          ))}
        </ul>
      </div>

      {/* RAIL */}
      <section id="rail" className="scroll-mt-16 py-20 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <SectionHead n="01" eyebrow="On the rail now" title="New in & most picked" link={{ href: "/shop", label: `Shop all ${products.length}` }} />
          <div className="mt-10">
            <ProductRail products={ranked} label="Products" />
          </div>
        </div>
      </section>

      {/* CATEGORY INDEX */}
      <section className="border-t border-line py-20 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <SectionHead n="02" eyebrow="The index" title="Shop by style" />
          <ul className="mt-12 border-t border-line">
            {categories.map((c, i) => (
              <li key={c.id} className="border-b border-line">
                <Link href={`/shop?c=${c.id}`} className="group relative flex items-center gap-4 py-5 sm:gap-8 sm:py-7">
                  <span className="label hidden w-8 text-mute sm:block">0{i + 1}</span>
                  <span className="relative size-16 shrink-0 overflow-hidden bg-surface sm:hidden">
                    <Image src={categoryImage[c.id]} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                  <span className="display text-[7.4vw] transition duration-500 ease-[var(--ease-out-soft)] group-hover:translate-x-3 group-hover:text-red sm:text-7xl xl:text-8xl">
                    {c.label}
                  </span>
                  <span className="ml-auto hidden max-w-[16rem] text-right text-sm text-mute md:block">{c.note}</span>
                  <span className="label hidden shrink-0 text-mute sm:inline">
                    {categoryCount(c.id)} {categoryCount(c.id) === 1 ? "style" : "styles"}
                  </span>
                  <ArrowIcon className="hidden size-6 shrink-0 transition group-hover:-rotate-45 group-hover:text-red sm:block" />
                  {/* Hover preview (desktop) */}
                  <span className="pointer-events-none absolute left-[46%] top-1/2 z-10 hidden aspect-[3/4] w-44 -translate-y-1/2 rotate-3 scale-90 overflow-hidden opacity-0 shadow-2xl transition duration-500 ease-[var(--ease-out-soft)] group-hover:rotate-0 group-hover:scale-100 group-hover:opacity-100 lg:block">
                    <Image src={categoryImage[c.id]} alt="" fill sizes="176px" className="object-cover" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SPOTLIGHT */}
      <section className="light">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-2">
          <div className="relative min-h-[520px] lg:min-h-[860px]">
            <Image
              src="/media/products/lifestyle-full.webp"
              alt="A man wearing the Vintie Jacquard Dash Tee in taupe with black wide-leg trousers"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <span className="label absolute left-4 top-4 bg-red px-2 py-1 text-white sm:left-6 sm:top-6">{jacquard.badge}</span>
          </div>
          <div className="flex flex-col justify-between gap-12 px-4 py-14 sm:px-10 lg:px-16 lg:py-20">
            <div>
              <p className="label text-mute">(03) The one people ask about</p>
              <h2 className="display mt-5 text-5xl sm:text-6xl xl:text-7xl">
                Jacquard
                <br />
                Dash Tee
              </h2>
              <p className="mt-6 max-w-md text-mute">{jacquard.description}</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[jacquard.colours[0].images[1], jacquard.colours[0].images[2], jacquard.colours[1].images[0]].map((src, i) => (
                <div key={src} className="relative aspect-[3/4] overflow-hidden bg-surface-2">
                  <Image src={src} alt="" fill sizes="(min-width: 1024px) 14vw, 30vw" className={`object-cover ${i === 0 ? "scale-150" : ""}`} />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6">
              <div>
                <p className="font-mono text-2xl">{formatNaira(jacquard.price)}</p>
                <p className="label mt-1 text-mute">{jacquard.colours.map((c) => c.name).join(" / ")} · M–2XL</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {jacquard.colours.map((c, i) => (
                  <Link
                    key={c.name}
                    href={`/shop/${jacquard.slug}${i ? `?colour=${c.name}` : ""}`}
                    className={`btn ${i === 0 ? "btn-solid" : "btn-ghost"}`}
                  >
                    <span className="size-3 rounded-full" style={{ backgroundColor: c.hex }} /> Shop {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COLOUR STORY */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <ColourStory product={henley} />
        </div>
      </section>

      {/* CLOSE-UPS */}
      <section className="slats border-t border-line py-20 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="label text-mute">(05) Up close</p>
              <h2 className="display mt-5 text-5xl sm:text-6xl xl:text-7xl">
                Plain from afar.
                <br />
                <span className="outline-text">Texture up close.</span>
              </h2>
            </div>
            <p className="max-w-md text-mute lg:justify-self-end">
              Most of our pieces look simple across the room. Up close you see the weave, the rib and the stitching.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {closeUps.map((c, i) => (
              <Link key={c.src} href={c.href} className="group block">
                <div className="relative aspect-square overflow-hidden bg-surface">
                  <Image
                    src={c.src}
                    alt={`${c.body} fabric close-up`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="scale-[1.7] object-cover transition duration-1000 ease-[var(--ease-out-soft)] group-hover:scale-[2.1]"
                  />
                  <span className="label absolute left-3 top-3 text-white mix-blend-difference">0{i + 1}</span>
                </div>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold">{c.title}</p>
                    <p className="label mt-1 text-mute group-hover:text-fg">{c.body}</p>
                  </div>
                  <ArrowIcon className="mt-1 size-4 shrink-0 transition group-hover:-rotate-45 group-hover:text-red" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" className="light scroll-mt-16">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[1.1fr_1fr]">
          <div className="px-4 py-16 sm:px-10 lg:px-16 lg:py-24">
            <p className="label text-mute">(06) Visit the store</p>
            <h2 className="display mt-5 text-5xl sm:text-6xl xl:text-7xl">
              Try it on
              <br />
              in Yaba<span className="text-red">.</span>
            </h2>
            <p className="mt-6 max-w-md text-mute">
              Every piece on this site is on the rail in the store, in every size from M to 2XL. Feel the fabrics, try a few fits and pay in store.
            </p>

            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <ul className="space-y-5">
                <li className="flex gap-3">
                  <PinIcon className="mt-0.5 size-5 shrink-0 text-red" />
                  <p>
                    {site.address.line1}
                    <br />
                    <span className="text-mute">{site.address.line2}</span>
                  </p>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center">
                    <span className="size-2 rounded-full bg-red" />
                  </span>
                  <StoreStatus className="label" />
                </li>
                <li className="flex gap-3">
                  <PhoneIcon className="mt-0.5 size-5 shrink-0 text-red" />
                  <a href={`tel:+${site.phoneIntl}`} className="font-mono hover:underline">
                    {site.phoneDisplay}
                  </a>
                </li>
              </ul>
              <HoursTable />
            </div>

            <div className="mt-10 flex flex-wrap gap-2">
              <a href={site.address.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-red">
                Get directions <ArrowIcon />
              </a>
              <a href={whatsappLink("Hi Vintie, I'd like to visit the store. Is my size available?")} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <WhatsAppIcon /> Check stock first
              </a>
            </div>
          </div>
          <div className="relative min-h-[460px] lg:min-h-0">
            <Image
              src="/media/products/textured-polo-sand-hanger.webp"
              alt="A polo on the rail against the slatted wall at the Vintie store"
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* WHOLESALE */}
      <section className="bg-red text-white">
        <Link href="/wholesale" className="group mx-auto grid max-w-[1600px] gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-10 lg:py-20">
          <div>
            <p className="label text-white/80">(07) Wholesale &amp; trade</p>
            <h2 className="display mt-5 text-[9vw] sm:text-6xl xl:text-7xl">
              Stocking a store?
              <br />
              Kitting out a team?
            </h2>
            <p className="mt-6 max-w-xl text-white/80">
              We supply retailers and businesses across Nigeria. Tell us the styles, colours and quantities, and we will send a quote.
            </p>
          </div>
          <span className="btn bg-white text-black transition group-hover:bg-black group-hover:text-white">
            Get a quote <ArrowIcon />
          </span>
        </Link>
      </section>
    </>
  );
}

function SectionHead({ n, eyebrow, title, link }: { n: string; eyebrow: string; title: string; link?: { href: string; label: string } }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className="label text-mute">
          ({n}) {eyebrow}
        </p>
        <h2 className="display mt-5 text-5xl sm:text-6xl xl:text-7xl">{title}</h2>
      </div>
      {link && (
        <Link href={link.href} className="label link-underline inline-flex items-center gap-2 pb-1">
          {link.label} <ArrowIcon />
        </Link>
      )}
    </div>
  );
}
