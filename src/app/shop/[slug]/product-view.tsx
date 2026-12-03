"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CloseIcon, HeartIcon, MinusIcon, PinIcon, PlusIcon, RulerIcon, TruckIcon, WhatsAppIcon } from "@/components/icons";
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

  const [slide, setSlide] = useState(0);
  const [size, setSize] = useState<Size | null>(null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const saved = useStore((s) => s.saved.includes(product.slug));
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    actions.viewed(product.slug);
  }, [product.slug]);

  function chooseColour(name: string) {
    setPicked(name);
    setSlide(0);
    track.current?.scrollTo({ left: 0 });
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
  const odd = images.length % 2 === 1;

  return (
    <div className="mx-auto grid max-w-[1600px] gap-8 pb-20 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:gap-14 lg:px-10">
      {/* Gallery: swipe carousel on mobile, image grid on desktop */}
      <div className="relative min-w-0">
        <ul
          ref={track}
          key={colour.name}
          onScroll={(e) => {
            const el = e.currentTarget;
            setSlide(Math.round(el.scrollLeft / el.clientWidth));
          }}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto lg:grid lg:grid-cols-2 lg:gap-1.5 lg:overflow-visible"
          aria-label={`${product.name} in ${colour.name}, ${images.length} ${images.length === 1 ? "image" : "images"}`}
        >
          {images.map((src, i) => {
            const wide = images.length === 1 || (odd && i === 0);
            return (
              <li
                key={src}
                className={`relative aspect-[3/4] w-full shrink-0 snap-start overflow-hidden bg-surface ${wide ? "lg:col-span-2 lg:aspect-[4/5]" : ""}`}
              >
                <Image
                  src={src}
                  alt={`${product.name} in ${colour.name}, image ${i + 1} of ${images.length}`}
                  fill
                  priority={i === 0}
                  sizes={wide ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 28vw, 100vw"}
                  className="animate-fade object-cover"
                />
              </li>
            );
          })}
        </ul>
        {product.badge && <span className="label absolute left-0 top-4 bg-red px-2 py-1 text-white">{product.badge}</span>}
        {images.length > 1 && (
          <div className="label pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between text-white lg:hidden">
            <span className="bg-black/50 px-2 py-1 backdrop-blur">
              {slide + 1} / {images.length}
            </span>
            <span className="flex gap-1.5">
              {images.map((src, i) => (
                <span key={src} className={`h-0.5 w-5 ${i === slide ? "bg-white" : "bg-white/35"}`} />
              ))}
            </span>
          </div>
        )}
      </div>

      {/* Buy box */}
      <div className="min-w-0 px-4 sm:px-0 lg:sticky lg:top-24 lg:self-start">
        <p className="label text-mute">
          {categoryLabel(product.category)} <span className="text-line-strong">/</span> {product.colours.length}{" "}
          {product.colours.length === 1 ? "colour" : "colours"}
        </p>
        <h1 className="display mt-4 text-[8.6vw] sm:text-5xl xl:text-6xl">{product.name}</h1>
        <div className="mt-5 flex items-center gap-4">
          <p className="font-mono text-2xl tabular-nums">{formatNaira(product.price)}</p>
          <span className="label flex items-center gap-1.5 text-emerald-400">
            <span className="size-1.5 rounded-full bg-emerald-400" /> In store now
          </span>
        </div>
        <p className="mt-5 max-w-lg text-fg/75">{product.description}</p>

        {/* Colour */}
        <fieldset className="mt-8 border-t border-line pt-6">
          <legend className="label float-left w-full">
            <span className="text-mute">Colour</span> <span className="ml-2">{colour.name}</span>
          </legend>
          <div className="clear-both flex flex-wrap gap-2 pt-3">
            {product.colours.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => chooseColour(c.name)}
                aria-pressed={c.name === colour.name}
                aria-label={c.name}
                title={c.name}
                className={`relative size-16 overflow-hidden bg-surface outline-offset-2 transition ${c.name === colour.name ? "outline outline-2 outline-fg" : "opacity-60 hover:opacity-100"}`}
              >
                <Image src={c.images[0]} alt="" fill sizes="64px" className="scale-150 object-cover object-[50%_35%]" />
                <span className="absolute bottom-1 right-1 size-3 rounded-full ring-1 ring-white" style={{ backgroundColor: c.hex }} />
              </button>
            ))}
          </div>
        </fieldset>

        {/* Size */}
        <fieldset className="mt-6" id="size-picker">
          <div className="flex items-center justify-between">
            <legend className="label">
              <span className="text-mute">Size</span> <span className="ml-2">{size ?? "Choose one"}</span>
            </legend>
            <button type="button" onClick={() => setGuideOpen(true)} className="label inline-flex items-center gap-1.5 text-mute underline-offset-4 hover:text-fg hover:underline">
              <RulerIcon className="size-4" /> Size guide
            </button>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-1.5">
            {site.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSize(s);
                  setSizeError(false);
                }}
                aria-pressed={size === s}
                className={`h-12 border font-mono text-sm font-semibold transition ${
                  size === s ? "border-fg bg-fg text-bg" : `hover:border-fg ${sizeError ? "border-red" : "border-line-strong"}`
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
        <div className="mt-6 flex gap-1.5">
          <div className="flex items-center border border-line-strong">
            <button type="button" className="grid size-12 place-items-center hover:text-red" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
              <MinusIcon />
            </button>
            <span className="w-7 text-center font-mono font-semibold tabular-nums" aria-live="polite">
              {qty}
            </span>
            <button type="button" className="grid size-12 place-items-center hover:text-red" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity">
              <PlusIcon />
            </button>
          </div>
          <button type="button" onClick={addToBag} className="btn btn-solid h-auto min-w-0 flex-1 px-3">
            Add to bag · {formatNaira(product.price * qty)}
          </button>
          <button
            type="button"
            onClick={() => actions.toggleSaved(product.slug)}
            aria-pressed={saved}
            aria-label={saved ? "Remove from saved" : "Save for later"}
            className={`grid w-12 shrink-0 place-items-center border transition ${saved ? "border-red text-red" : "border-line-strong hover:border-fg"}`}
          >
            <HeartIcon filled={saved} />
          </button>
        </div>
        <button type="button" onClick={buyOnWhatsApp} className="btn btn-whatsapp mt-1.5 w-full">
          <WhatsAppIcon /> Buy now on WhatsApp
        </button>

        <ul className="mt-6 grid gap-px bg-line text-sm sm:grid-cols-2">
          <li className="flex gap-3 bg-bg p-4">
            <PinIcon className="size-5 shrink-0 text-red" />
            <span>
              <strong className="font-semibold">Free pick-up</strong>
              <span className="block text-mute">Yaba store, usually same day</span>
            </span>
          </li>
          <li className="flex gap-3 bg-bg p-4">
            <TruckIcon className="size-5 shrink-0 text-red" />
            <span>
              <strong className="font-semibold">Nationwide delivery</strong>
              <span className="block text-mute">Fee confirmed on WhatsApp</span>
            </span>
          </li>
        </ul>

        <div className="mt-2 divide-y divide-line border-y border-line">
          <Accordion title="Details" defaultOpen>
            <ul className="space-y-1.5 text-fg/75">
              {product.details.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="mt-2 h-px w-3 shrink-0 bg-red" />
                  {d}
                </li>
              ))}
            </ul>
          </Accordion>
          <Accordion title="Fit & sizing">
            <p className="mb-4 text-fg/75">{product.fit}</p>
            <SizeGuideTable />
          </Accordion>
          <Accordion title="Delivery, pick-up & payment">
            <div className="space-y-3 text-fg/75">
              <p>
                <strong className="text-fg">Pick-up:</strong> free from {site.address.line1}, {site.address.line2}. We will message you on WhatsApp when it is ready.
              </p>
              <p>
                <strong className="text-fg">Delivery:</strong> anywhere in Nigeria. The fee depends on your location and is confirmed on WhatsApp before you pay.
              </p>
              <p>
                <strong className="text-fg">Payment:</strong> bank transfer after we confirm your order, or pay in store.
              </p>
            </div>
          </Accordion>
        </div>

        <div className="label mt-6 flex flex-wrap gap-x-6 gap-y-2 text-mute">
          <a
            href={whatsappLink(`Hi Vintie, I have a question about the ${product.name} (${colour.name}).`)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 hover:text-fg"
          >
            <WhatsAppIcon className="size-4" /> Ask about this piece
          </a>
          <button type="button" onClick={share} className="hover:text-fg">
            Share ↗
          </button>
        </div>
      </div>

      {guideOpen && <SizeGuideModal onClose={() => setGuideOpen(false)} />}
    </div>
  );
}

function SizeGuideModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const fn = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true" aria-label="Size guide">
      <div className="absolute inset-0 animate-fade bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md animate-rise border border-line bg-bg p-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="display text-2xl">Size guide</p>
          <button type="button" onClick={onClose} className="p-2 hover:text-red" aria-label="Close size guide">
            <CloseIcon />
          </button>
        </div>
        <SizeGuideTable />
      </div>
    </div>
  );
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  return (
    <details className="group" open={defaultOpen}>
      <summary className="label flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden">
        {title}
        <PlusIcon className="size-4 transition group-open:rotate-45" />
      </summary>
      <div className="pb-5 text-sm">{children}</div>
    </details>
  );
}
