import Image from "next/image";
import Link from "next/link";
import { ColourStory } from "@/components/colour-story";
import { ArrowIcon, ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { LoopVideo } from "@/components/loop-video";
import { ProductCard } from "@/components/product-card";
import { HoursTable, StoreStatus } from "@/components/store-status";
import { categories, categoryCount, getProduct, products } from "@/lib/products";
import { formatNaira, site, whatsappLink } from "@/lib/site";

const categoryCover: Record<string, string> = {
  polos: "/media/products/textured-polo-duo.webp",
  tees: "/media/products/jacquard-tee-duo.webp",
  henleys: "/media/products/henley-navy.webp",
  sweatshirts: "/media/products/layered-crew-khaki.webp",
};

const closeUps = [
  { src: "/media/products/jacquard-tee-taupe-detail.webp", title: "Woven dash", body: "Jacquard Dash Tee", href: "/shop/jacquard-dash-tee" },
  { src: "/media/products/textured-polo-mauve-detail.webp", title: "Fine stripe + snaps", body: "Textured Snap Polo", href: "/shop/textured-snap-polo" },
  { src: "/media/products/waffle-polo-sky-detail.webp", title: "Micro waffle", body: "Waffle Snap Polo", href: "/shop/waffle-snap-polo" },
  { src: "/media/products/ribbed-tee-cream-detail.webp", title: "Horizontal rib", body: "Ribbed Crew Tee", href: "/shop/ribbed-crew-tee" },
];

const looks = [
  { src: "/media/video/look-white.mp4", poster: "/media/video/look-white-poster.webp", caption: "Cream tee, black wide-leg trousers", n: "01" },
  { src: "/media/video/look-stripe.mp4", poster: "/media/video/look-stripe-poster.webp", caption: "Stripes for the weekend", n: "02" },
  { src: "/media/video/sweat-detail.mp4", poster: "/media/video/sweat-detail-poster.webp", caption: "Layered crew, up close", n: "03" },
];

export default function Home() {
  const featured = [...products].sort((a, b) => a.rank - b.rank).slice(0, 4);
  const henley = getProduct("everyday-henley")!;
  const hero = getProduct("jacquard-dash-tee")!;

  return (
    <>
      {/* HERO */}
      <section className="slats relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 pb-12 pt-10 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6 lg:pb-16 lg:pt-14">
          <div className="flex flex-col justify-between">
            <div>
              <p className="eyebrow flex animate-rise items-center gap-3 text-mute">
                <span className="h-px w-8 bg-red" /> Menswear · Yaba, Lagos
              </p>
              <h1 className="display mt-6 animate-rise text-[17vw] [animation-delay:80ms] sm:text-[13vw] lg:text-[8.6rem] xl:text-[10rem]">
                Dress
                <br />
                quiet<span className="text-red">.</span>
                <br />
                <span className="font-serif text-[0.78em] font-normal normal-case italic tracking-normal">get noticed.</span>
              </h1>
              <p className="mt-8 max-w-md animate-rise text-lg text-ink-2 [animation-delay:160ms]">
                Polos, henleys, tees and sweatshirts in textured fabrics and quiet colours. Made for Lagos heat, cut to look sharp from 10am to late.
              </p>
              <div className="mt-8 flex animate-rise flex-wrap gap-3 [animation-delay:240ms]">
                <Link href="/shop" className="btn btn-ink">
                  Shop the rail <ArrowIcon />
                </Link>
                <a href="#visit" className="btn btn-line">
                  Visit the store
                </a>
              </div>
            </div>

            <dl className="mt-12 grid grid-cols-3 border-t border-ink/80 pt-5 text-sm">
              <div>
                <dt className="eyebrow text-[0.6rem] text-mute">Every piece</dt>
                <dd className="display mt-1 text-2xl sm:text-4xl">{formatNaira(35000)}</dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.6rem] text-mute">Sizes</dt>
                <dd className="display mt-1 text-2xl sm:text-4xl">M–2XL</dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.6rem] text-mute">Delivery</dt>
                <dd className="display mt-1 text-2xl sm:text-4xl">Nationwide</dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div className="relative aspect-[3/4] overflow-hidden bg-ink lg:aspect-auto lg:h-full lg:min-h-[640px]">
              <Image
                src="/media/products/lifestyle-full.webp"
                alt="A man wearing the Vintie Jacquard Dash Tee in taupe with black wide-leg trousers"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <Link
                href={`/shop/${hero.slug}`}
                className="group absolute inset-x-4 bottom-4 flex items-center gap-4 bg-white/95 p-3 pr-5 backdrop-blur transition hover:bg-white sm:inset-x-auto sm:left-4"
              >
                <Image src={hero.colours[0].images[2]} alt="" width={56} height={75} className="h-[75px] w-14 object-cover" />
                <span>
                  <span className="eyebrow block text-[0.6rem] text-red">On him</span>
                  <span className="block font-semibold">{hero.name}</span>
                  <span className="block text-sm text-mute">Taupe · {formatNaira(hero.price)}</span>
                </span>
                <ArrowIcon className="ml-2 size-4 transition group-hover:translate-x-1" />
              </Link>
            </div>
            <span className="eyebrow absolute -left-3 top-6 hidden origin-left -rotate-90 text-mute lg:block">Est. Yaba · Lagos</span>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:py-28">
        <SectionHead eyebrow="The rail" title="Shop by style" link={{ href: "/shop", label: "Shop all" }} />
        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {categories.map((c, i) => (
            <Link key={c.id} href={`/shop?c=${c.id}`} className="group relative aspect-[3/4] overflow-hidden bg-paper-2">
              <Image
                src={categoryCover[c.id]}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
              <span className="eyebrow absolute left-3 top-3 text-white/80">0{i + 1}</span>
              <div className="absolute inset-x-3 bottom-3 text-white sm:inset-x-4 sm:bottom-4">
                <p className="display text-[2rem] sm:text-5xl">{c.label}</p>
                <p className="mt-1 flex items-center justify-between text-sm text-white/80">
                  <span className="hidden sm:inline">{c.note}</span>
                  <span className="tabular-nums">{categoryCount(c.id)} {categoryCount(c.id) === 1 ? "style" : "styles"}</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:py-28">
          <SectionHead eyebrow="Most picked" title="On the rail now" link={{ href: "/shop", label: `All ${products.length} styles` }} />
          <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4 lg:gap-x-4">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* COLOUR STORY */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:py-28">
        <ColourStory product={henley} />
      </section>

      {/* CLOSE-UPS */}
      <section className="slats-dark bg-concrete text-white">
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:py-28">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow text-red">Up close</p>
              <h2 className="display mt-4 text-6xl sm:text-7xl">
                Plain from afar.
                <br />
                <span className="text-white/40">Texture up close.</span>
              </h2>
            </div>
            <p className="max-w-md text-white/60 lg:justify-self-end">
              Most of our pieces look simple across the room. Up close you see the weave, the rib and the stitching. Tap a swatch to see the piece.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {closeUps.map((c) => (
              <Link key={c.src} href={c.href} className="group">
                <div className="relative aspect-square overflow-hidden rounded-full border border-white/10">
                  <Image
                    src={c.src}
                    alt={`${c.body} fabric close-up`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="scale-[1.6] object-cover transition duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.85]"
                  />
                </div>
                <p className="mt-4 text-center font-semibold">{c.title}</p>
                <p className="text-center text-sm text-white/50 group-hover:text-white">{c.body} →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LOOKBOOK */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:py-28" id="lookbook">
        <SectionHead eyebrow="Lookbook" title="Worn in Lagos" link={{ href: site.instagram, label: `More on ${site.instagramHandle}`, external: true }} />
        <div className="mt-10 grid snap-x snap-mandatory grid-flow-col auto-cols-[78%] gap-3 overflow-x-auto pb-4 sm:auto-cols-[45%] lg:grid-flow-row lg:grid-cols-3 lg:gap-4 lg:overflow-visible">
          {looks.map((l) => (
            <figure key={l.src} className="snap-start">
              <div className="relative aspect-[9/16] overflow-hidden bg-ink lg:aspect-[4/5]">
                <LoopVideo src={l.src} poster={l.poster} label={l.caption} className="absolute inset-0 size-full object-cover" />
                <span className="display absolute left-4 top-4 text-5xl text-white/90 mix-blend-difference">{l.n}</span>
              </div>
              <figcaption className="mt-3 text-sm text-mute">{l.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" className="scroll-mt-20 bg-ink text-white">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
          <div className="relative min-h-[420px] lg:min-h-[720px]">
            <Image
              src="/media/products/textured-polo-sand-hanger.webp"
              alt="A polo on the rail at the Vintie store in Yaba"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/30" />
          </div>
          <div className="px-4 py-16 sm:px-10 lg:px-16 lg:py-24">
            <p className="eyebrow text-red">Visit the store</p>
            <h2 className="display mt-4 text-6xl sm:text-7xl">
              Try it on
              <br />
              in Yaba.
            </h2>
            <p className="mt-6 max-w-md text-white/60">
              Every piece on this site is on the rail in the store, in every size from M to 2XL. Come and feel the fabrics, try a few fits, and pay in store.
            </p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div className="space-y-5">
                <div className="flex gap-3">
                  <PinIcon className="mt-0.5 size-5 shrink-0 text-red" />
                  <p>
                    {site.address.line1}
                    <br />
                    <span className="text-white/60">{site.address.line2}</span>
                  </p>
                </div>
                <div className="flex gap-3">
                  <ClockIcon className="mt-0.5 size-5 shrink-0 text-red" />
                  <StoreStatus className="text-white" />
                </div>
                <div className="flex gap-3">
                  <PhoneIcon className="mt-0.5 size-5 shrink-0 text-red" />
                  <a href={`tel:+${site.phoneIntl}`} className="hover:underline">
                    {site.phoneDisplay}
                  </a>
                </div>
              </div>
              <HoursTable />
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={site.address.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-red">
                Get directions <ArrowIcon />
              </a>
              <a href={whatsappLink("Hi Vintie, I'd like to visit the store. Is my size available?")} target="_blank" rel="noreferrer" className="btn btn-line">
                <WhatsAppIcon /> Check stock first
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHOLESALE */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6">
        <div className="slats relative grid items-center gap-8 border border-ink p-8 sm:p-12 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow text-red">Wholesale &amp; retail</p>
            <h2 className="display mt-3 text-5xl sm:text-6xl">Stocking a store? Kitting out a team?</h2>
            <p className="mt-4 max-w-xl text-mute">
              We supply retailers and businesses across Nigeria. Tell us the styles, colours and quantities, and we will send a quote.
            </p>
          </div>
          <Link href="/wholesale" className="btn btn-ink">
            Get a wholesale quote <ArrowIcon />
          </Link>
        </div>
      </section>
    </>
  );
}

function SectionHead({
  eyebrow,
  title,
  link,
}: {
  eyebrow: string;
  title: string;
  link?: { href: string; label: string; external?: boolean };
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow text-red">{eyebrow}</p>
        <h2 className="display mt-3 text-5xl sm:text-6xl lg:text-7xl">{title}</h2>
      </div>
      {link &&
        (link.external ? (
          <a href={link.href} target="_blank" rel="noreferrer" className="link-underline inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest">
            {link.label} <ArrowIcon />
          </a>
        ) : (
          <Link href={link.href} className="link-underline inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest">
            {link.label} <ArrowIcon />
          </Link>
        ))}
    </div>
  );
}
