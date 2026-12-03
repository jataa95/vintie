"use client";

import Link from "next/link";
import { useState } from "react";
import { BagLines, bagTotals } from "@/components/bag-drawer";
import { WhatsAppIcon } from "@/components/icons";
import { getProduct } from "@/lib/products";
import { formatNaira, site, whatsappLink } from "@/lib/site";
import { actions, useStore } from "@/lib/store";

type Method = "pickup" | "lagos" | "nationwide";

const methods: { id: Method; title: string; note: string }[] = [
  { id: "pickup", title: "Pick up in store", note: "Free · Yaba, Lagos" },
  { id: "lagos", title: "Delivery in Lagos", note: "Fee confirmed on WhatsApp" },
  { id: "nationwide", title: "Outside Lagos", note: "Fee confirmed on WhatsApp" },
];

function makeRef() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 5; i++) out += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `VT-${out}`;
}

export function CheckoutForm() {
  const bag = useStore((s) => s.bag);
  const { items, subtotal } = bagTotals(bag);
  const [method, setMethod] = useState<Method>("pickup");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<{ ref: string; link: string } | null>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").replace(/\s+/g, "");
    const address = String(data.get("address") ?? "").trim();
    const city = String(data.get("city") ?? "").trim();
    const notes = String(data.get("notes") ?? "").trim();

    const next: Record<string, string> = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^(\+?234|0)[789][01]\d{8}$/.test(phone)) next.phone = "Enter a Nigerian number, e.g. 0803 123 4567.";
    if (method !== "pickup" && address.length < 6) next.address = "We need an address to deliver to.";
    if (method !== "pickup" && city.length < 2) next.city = "Which city or state?";
    setErrors(next);
    if (Object.keys(next).length) return;

    const ref = makeRef();
    const lines = bag
      .map((l) => {
        const p = getProduct(l.slug);
        return p ? `• ${p.name} — ${l.colour}, ${l.size} × ${l.qty} = ${formatNaira(p.price * l.qty)}` : null;
      })
      .filter(Boolean);
    const methodLabel = methods.find((m) => m.id === method)!.title;
    const msg = [
      `Hi Vintie! New order ${ref}`,
      "",
      ...lines,
      "",
      `Subtotal: ${formatNaira(subtotal)}`,
      `Fulfilment: ${methodLabel}`,
      method !== "pickup" ? `Address: ${address}, ${city}` : null,
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      notes ? `Notes: ${notes}` : null,
      "",
      "Please confirm availability and the total to pay.",
    ]
      .filter((l) => l !== null)
      .join("\n");
    const link = whatsappLink(msg);
    window.open(link, "_blank", "noopener");
    setSent({ ref, link });
  }

  if (sent) {
    return (
      <section className="slats flex min-h-[75vh] flex-col items-center justify-center px-4 py-20 text-center">
        <p className="label text-red">Order {sent.ref}</p>
        <h1 className="display mt-5 text-5xl sm:text-8xl">Sent to Vintie.</h1>
        <p className="mt-6 max-w-md text-mute">
          Your order opened in WhatsApp. Press send there, and we will confirm availability and the total within store hours. Keep the reference{" "}
          <strong className="font-mono text-fg">{sent.ref}</strong> for pick-up.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <a href={sent.link} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
            <WhatsAppIcon /> Open WhatsApp again
          </a>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              actions.clearBag();
              setSent(null);
            }}
          >
            Done, clear my bag
          </button>
        </div>
      </section>
    );
  }

  if (items === 0) {
    return (
      <section className="slats flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center">
        <p className="label text-mute">Checkout</p>
        <h1 className="display mt-5 text-5xl sm:text-8xl">Your bag is empty.</h1>
        <p className="mt-5 text-mute">Add a few pieces, then come back here to send your order.</p>
        <Link href="/shop" className="btn btn-solid mt-8">
          Shop the rail
        </Link>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-24 pt-12 sm:px-6 lg:px-10">
      <div className="grid gap-6 border-b border-line pb-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="label text-mute">Checkout</p>
          <h1 className="display mt-5 text-5xl sm:text-7xl">Send your order</h1>
        </div>
        <p className="max-w-md text-mute">
          No card needed here. We send your order to Vintie on WhatsApp, confirm stock and the total, then you pay by transfer or in store.
        </p>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <form onSubmit={submit} noValidate className="space-y-12">
          <fieldset>
            <legend className="flex items-baseline gap-4">
              <span className="label text-red">01</span>
              <span className="display text-2xl sm:text-3xl">How do you want it?</span>
            </legend>
            <div className="mt-5 grid gap-1.5 sm:grid-cols-3">
              {methods.map((m) => {
                const on = method === m.id;
                return (
                  <label key={m.id} className={`cursor-pointer border p-4 transition ${on ? "border-fg bg-surface" : "border-line hover:border-line-strong"}`}>
                    <input type="radio" name="method" value={m.id} checked={on} onChange={() => setMethod(m.id)} className="sr-only" />
                    <span className="flex items-center gap-2.5 font-semibold">
                      <span className={`grid size-4 place-items-center rounded-full border ${on ? "border-red" : "border-line-strong"}`}>
                        {on && <span className="size-2 rounded-full bg-red" />}
                      </span>
                      {m.title}
                    </span>
                    <span className="label mt-1.5 block pl-6.5 text-[0.62rem] text-mute">{m.note}</span>
                  </label>
                );
              })}
            </div>
            {method === "pickup" && (
              <p className="mt-3 text-sm text-mute">
                Pick up from {site.address.line1}, {site.address.line2}. Open Mon–Sat 10am–8pm, Sun 1pm–8pm.
              </p>
            )}
          </fieldset>

          <fieldset className="space-y-4">
            <legend className="mb-5 flex items-baseline gap-4">
              <span className="label text-red">02</span>
              <span className="display text-2xl sm:text-3xl">Your details</span>
            </legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" name="name" autoComplete="name" error={errors.name} />
              <Field label="Phone (WhatsApp)" name="phone" type="tel" autoComplete="tel" placeholder="0803 123 4567" error={errors.phone} />
            </div>
            {method !== "pickup" && (
              <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
                <Field label="Delivery address" name="address" autoComplete="street-address" error={errors.address} />
                <Field label="City / State" name="city" autoComplete="address-level2" placeholder={method === "lagos" ? "e.g. Lekki" : "e.g. Abuja"} error={errors.city} />
              </div>
            )}
            <label className="block">
              <span className="label mb-2 block">
                Notes <span className="text-mute">(optional)</span>
              </span>
              <textarea name="notes" rows={3} className="field" placeholder="Height, fit questions, gift wrap…" />
            </label>
          </fieldset>

          <button type="submit" className="btn btn-whatsapp h-14 w-full">
            <WhatsAppIcon /> Send order on WhatsApp · {formatNaira(subtotal)}
          </button>
        </form>

        <aside className="h-fit border border-line bg-surface p-5 lg:sticky lg:top-24">
          <div className="flex items-baseline justify-between border-b border-line pb-4">
            <p className="display text-xl">Your bag</p>
            <p className="label text-mute">
              {items} {items === 1 ? "piece" : "pieces"}
            </p>
          </div>
          <BagLines />
          <dl className="space-y-2 border-t border-line pt-4 font-mono text-sm">
            <div className="flex justify-between">
              <dt className="text-mute">Subtotal</dt>
              <dd className="tabular-nums">{formatNaira(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mute">{method === "pickup" ? "Pick-up" : "Delivery"}</dt>
              <dd>{method === "pickup" ? "Free" : "On WhatsApp"}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-base font-semibold">
              <dt>
                Total {method !== "pickup" && <span className="text-xs font-normal text-mute">(before delivery)</span>}
              </dt>
              <dd className="tabular-nums">{formatNaira(subtotal)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, error, ...props }: { label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `f-${props.name}`;
  return (
    <div>
      <label htmlFor={id} className="label mb-2 block">
        {label}
      </label>
      <input id={id} className={`field ${error ? "border-red" : ""}`} aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} {...props} />
      {error && (
        <p id={`${id}-e`} className="mt-1.5 text-sm text-red">
          {error}
        </p>
      )}
    </div>
  );
}
