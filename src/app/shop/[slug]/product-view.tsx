"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { HeartIcon, MinusIcon, PlusIcon, RulerIcon, TruckIcon, WhatsAppIcon, CloseIcon, PinIcon } from "@/components/icons";
import { SizeGuideTable } from "@/components/size-guide";
import { categoryLabel, type Product } from "@/lib/products";
import { formatNaira, site, whatsappLink, type Size } from "@/lib/site";
import { actions, useStore } from "@/lib/store";

function subscribeNoop() {
  return () => {};
}

/** Reads ?colour= without opting the page out of static rendering. */
function useInitialColour() {
  return useSyncExternalStore(
    subscribeNoop,
    () => new URLSearchParams(window.location.search).get("colour"),
    () => null,
  );
}

export function ProductView({ product }: { product: Product }) {
  const urlColour = useInitialColour();
  const [picked, setPicked] = useState<string | null>(null);
  const colourName = picked ?? (product.colours.some((c) => c.name === urlColour) ? urlColour! : product.colours[0].name);
  const colour = product.colours.find((c) => c.name === colourName) ?? product.colours[0];

  const [imageIndex, setImageIndex] = useState(0);
  const [size, setSize] = useState<Size | null>(null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const saved = useStore((s) => s.saved.includes(product.slug));

  useEffect(() => {
    actions.viewed(product.slug);
  }, [product.slug]);

  function chooseColour(name: string) {
    setPicked(name);
    setImageIndex(0);
    const url = new URL(window.location.href);
    url.searchParams.set("colour", name);
    window.history.replaceState(null, "", url);
  }

  function requireSize(): Size | null {
    if (!size) {
      setSizeError(true);
      document.getElementById("size-picker")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return null;
    }
    return size;
  }

  function addToBag() {
    const s = requireSize();
    if (!s) return;
    actions.addToBag({ slug: product.slug, colour: colour.name, size: s }, qty);
  }

  function buyOnWhatsApp() {
    const s = requireSize();
    if (!s) return;
    const msg = [
      "Hi Vintie, I'd like to order:",
      "",
      `• ${product.name} — ${colour.name}, size ${s} × ${qty} (${formatNaira(product.price * qty)})`,
      "",
      `${site.url}/shop/${product.slug}?colour=${encodeURIComponent(colour.name)}`,
      "",
      "Is it available?",
    ].join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener");
  }

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${product.name} | Vintie`, url });
      } catch {
        /* user cancelled */
      }
      return;
    }
    await navigator.clipboard?.writeText(url);
    actions.toast("Link copied");
  }

  const images = colour.images;
  const current = images[Math.min(imageIndex, images.length - 1)];

  return (
    <div className="mx-auto grid max-w-[1440px] gap-8 px-4 pb-20 pt-6 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      {/* Gallery */}
      <div className="lg:sticky lg:top-20 lg:self-start">
        <div className="flex flex-col-reverse gap-3 lg:flex-row">
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto lg:w-20 lg:flex-col">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setImageIndex(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-current={i === imageIndex}
                  className={`relative aspect-[3/4] w-16 shrink-0 overflow-hidden bg-paper-2 transition lg:w-full ${
                    i === imageIndex ? "ring-2 ring-ink" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
          <div className="relative aspect-[3/4] flex-1 overflow-hidden bg-paper-2">
            <Image
              key={current}
              src={current}
              alt={`${product.name} in ${colour.name}, image ${imageIndex + 1} of ${images.length}`}
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="animate-fade object-cover"
            />
            {product.badge && <span className="eyebrow absolute left-4 top-4 bg-white px-2 py-1 text-[0.6rem]">{product.badge}</span>}
            {images.length > 1 && (
              <div className="absolute inset-x-0 bottom-0 flex justify-between p-3 lg:hidden">
                <button type="button" onClick={() => setImageIndex((i) => (i - 1 + images.length) % images.length)} className="grid size-10 place-items-center rounded-full bg-white/90" aria-label="Previous image">
                  ‹
                </button>
                <button type="button" onClick={() => setImageIndex((i) => (i + 1) % images.length)} className="grid size-10 place-items-center rounded-full bg-white/90" aria-label="Next image">
                  ›
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Buy box */}
      <div className="lg:pt-4">
        <p className="eyebrow text-red">{categoryLabel(product.category)}</p>
        <h1 className="display mt-3 text-5xl sm:text-6xl lg:text-7xl">{product.name}</h1>
        <div className="mt-4 flex items-center gap-4">
          <p className="text-2xl font-bold tabular-nums">{formatNaira(product.price)}</p>
          <span className="flex items-center gap-1.5 text-sm text-emerald-700">
            <span className="size-1.5 rounded-full bg-emerald-600" /> In store now
          </span>
        </div>
        <p className="mt-5 max-w-lg text-ink-2">{product.description}</p>

        {/* Colour */}
        <fieldset className="mt-8">
          <legend className="text-sm">
            <span className="font-semibold">Colour:</span> <span className="text-mute">{colour.name}</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.colours.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => chooseColour(c.name)}
                aria-pressed={c.name === colour.name}
                aria-label={c.name}
                title={c.name}
                className={`relative size-14 overflow-hidden border-2 bg-paper-2 transition ${c.name === colour.name ? "border-ink" : "border-transparent hover:border-line"}`}
              >
                <Image src={c.images[0]} alt="" fill sizes="56px" className="object-cover object-[50%_35%] scale-150" />
                <span className="absolute bottom-1 right-1 size-3 rounded-full border border-white" style={{ backgroundColor: c.hex }} />
              </button>
            ))}
          </div>
        </fieldset>

        {/* Size */}
        <fieldset className="mt-8" id="size-picker">
          <div className="flex items-center justify-between">
            <legend className="text-sm">
              <span className="font-semibold">Size:</span> <span className="text-mute">{size ?? "Choose a size"}</span>
            </legend>
            <button type="button" onClick={() => setGuideOpen(true)} className="inline-flex items-center gap-1.5 text-sm underline underline-offset-4 hover:text-red">
              <RulerIcon className="size-4" /> Size guide
            </button>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {site.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSize(s);
                  setSizeError(false);
                }}
                aria-pressed={size === s}
                className={`h-12 border text-sm font-semibold transition ${
                  size === s ? "border-ink bg-ink text-white" : `bg-white hover:border-ink ${sizeError ? "border-red" : "border-line"}`
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {sizeError && (
            <p className="mt-2 text-sm text-red" role="alert">
              Please choose a size first.
            </p>
          )}
          <p className="mt-2 text-xs text-mute">{product.fit}</p>
        </fieldset>

        {/* Actions */}
        <div className="mt-8 flex gap-2">
          <div className="flex items-center border border-line bg-white">
            <button type="button" className="grid size-12 place-items-center" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
              <MinusIcon />
            </button>
            <span className="w-8 text-center font-semibold tabular-nums" aria-live="polite">
              {qty}
            </span>
            <button type="button" className="grid size-12 place-items-center" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity">
              <PlusIcon />
            </button>
          </div>
          <button type="button" onClick={addToBag} className="btn btn-ink h-auto flex-1">
            Add to bag · {formatNaira(product.price * qty)}
          </button>
          <button
            type="button"
            onClick={() => actions.toggleSaved(product.slug)}
            aria-pressed={saved}
            aria-label={saved ? "Remove from saved" : "Save for later"}
            className={`grid w-12 place-items-center border transition ${saved ? "border-red text-red" : "border-line bg-white hover:border-ink"}`}
          >
            <HeartIcon filled={saved} />
          </button>
        </div>
        <button type="button" onClick={buyOnWhatsApp} className="btn mt-2 w-full bg-[#1f7a4d] text-white hover:bg-[#17643e]">
          <WhatsAppIcon /> Buy now on WhatsApp
        </button>

        <ul className="mt-8 grid gap-3 border-y border-line py-5 text-sm sm:grid-cols-2">
          <li className="flex gap-3">
            <PinIcon className="size-5 shrink-0 text-red" />
            <span>
              <strong className="font-semibold">Free pick-up</strong>
              <span className="block text-mute">Yaba store, usually same day</span>
            </span>
          </li>
          <li className="flex gap-3">
            <TruckIcon className="size-5 shrink-0 text-red" />
            <span>
              <strong className="font-semibold">Nationwide delivery</strong>
              <span className="block text-mute">Fee confirmed on WhatsApp</span>
            </span>
          </li>
        </ul>

        <div className="divide-y divide-line border-b border-line">
          <Accordion title="Details" defaultOpen>
            <ul className="list-inside list-disc space-y-1 text-mute marker:text-red">
              {product.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Accordion>
          <Accordion title="Fit & sizing">
            <p className="mb-4 text-mute">{product.fit}</p>
            <SizeGuideTable />
          </Accordion>
          <Accordion title="Delivery, pick-up & payment">
            <div className="space-y-3 text-mute">
              <p>
                <strong className="text-ink">Pick-up:</strong> free from {site.address.line1}, {site.address.line2}. We will message you on WhatsApp when it is ready.
              </p>
              <p>
                <strong className="text-ink">Delivery:</strong> anywhere in Nigeria. The fee depends on your location and is confirmed on WhatsApp before you pay.
              </p>
              <p>
                <strong className="text-ink">Payment:</strong> bank transfer after we confirm your order, or pay in store.
              </p>
            </div>
          </Accordion>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a
            href={whatsappLink(`Hi Vintie, I have a question about the ${product.name} (${colour.name}).`)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 underline underline-offset-4 hover:text-red"
          >
            <WhatsAppIcon className="size-4" /> Ask about this piece
          </a>
          <button type="button" onClick={share} className="underline underline-offset-4 hover:text-red">
            Share
          </button>
        </div>
      </div>

      {guideOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true" aria-label="Size guide">
          <div className="absolute inset-0 animate-fade bg-ink/50" onClick={() => setGuideOpen(false)} />
          <div className="relative w-full max-w-md animate-rise bg-paper p-6">
            <div className="mb-4 flex items-center justify-between">
              <p className="display text-3xl">Size guide</p>
              <button type="button" onClick={() => setGuideOpen(false)} className="p-2" aria-label="Close size guide">
                <CloseIcon />
              </button>
            </div>
            <SizeGuideTable />
          </div>
        </div>
      )}
    </div>
  );
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  return (
    <details className="group" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-semibold [&::-webkit-details-marker]:hidden">
        {title}
        <PlusIcon className="size-4 transition group-open:rotate-45" />
      </summary>
      <div className="pb-5 text-sm">{children}</div>
    </details>
  );
}
