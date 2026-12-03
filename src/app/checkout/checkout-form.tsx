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
  { id: "lagos", title: "Delivery within Lagos", note: "Fee confirmed on WhatsApp" },
  { id: "nationwide", title: "Delivery outside Lagos", note: "Fee confirmed on WhatsApp" },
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
      <section className="slats mx-auto flex min-h-[70vh] max-w-[1440px] flex-col items-center justify-center px-4 py-20 text-center">
        <p className="eyebrow text-red">Order {sent.ref}</p>
        <h1 className="display mt-4 text-6xl sm:text-8xl">Sent to Vintie.</h1>
        <p className="mt-6 max-w-md text-mute">
          Your order opened in WhatsApp. Press send there, and we will confirm availability and the total within store hours. Keep the reference <strong className="text-ink">{sent.ref}</strong> for pick-up.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={sent.link} target="_blank" rel="noreferrer" className="btn btn-ink">
            <WhatsAppIcon /> Open WhatsApp again
          </a>
          <button
            type="button"
            className="btn btn-line"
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
      <section className="slats mx-auto flex min-h-[60vh] max-w-[1440px] flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="display text-6xl sm:text-8xl">Your bag is empty.</h1>
        <p className="mt-4 text-mute">Add a few pieces, then come back here to send your order.</p>
        <Link href="/shop" className="btn btn-ink mt-8">
          Shop the rail
        </Link>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-24 pt-10 sm:px-6">
      <p className="eyebrow text-red">Checkout</p>
      <h1 className="display mt-3 text-6xl sm:text-7xl">Send your order</h1>
      <p className="mt-3 max-w-xl text-mute">
        No card needed here. We send your order to Vintie on WhatsApp, confirm stock and the total, then you pay by transfer or in store.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <form onSubmit={submit} noValidate className="space-y-10">
          <fieldset>
            <legend className="display text-3xl">1. How do you want it?</legend>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {methods.map((m) => (
                <label
                  key={m.id}
                  className={`cursor-pointer border p-4 transition ${method === m.id ? "border-ink bg-white" : "border-line hover:border-ink/40"}`}
                >
                  <input type="radio" name="method" value={m.id} checked={method === m.id} onChange={() => setMethod(m.id)} className="sr-only" />
                  <span className="flex items-center gap-2 font-semibold">
                    <span className={`grid size-4 place-items-center rounded-full border ${method === m.id ? "border-red" : "border-line"}`}>
                      {method === m.id && <span className="size-2 rounded-full bg-red" />}
                    </span>
                    {m.title}
                  </span>
                  <span className="mt-1 block pl-6 text-xs text-mute">{m.note}</span>
                </label>
              ))}
            </div>
            {method === "pickup" && (
              <p className="mt-3 text-sm text-mute">
                Pick up from {site.address.line1}, {site.address.line2}. Open Mon–Sat 10am–8pm, Sun 1pm–8pm.
              </p>
            )}
          </fieldset>

          <fieldset className="space-y-4">
            <legend className="display text-3xl">2. Your details</legend>
            <Field label="Full name" name="name" autoComplete="name" error={errors.name} />
            <Field label="Phone (WhatsApp)" name="phone" type="tel" autoComplete="tel" placeholder="0803 123 4567" error={errors.phone} />
            {method !== "pickup" && (
              <>
                <Field label="Delivery address" name="address" autoComplete="street-address" error={errors.address} />
                <Field label="City / State" name="city" autoComplete="address-level2" placeholder={method === "lagos" ? "e.g. Lekki" : "e.g. Abuja"} error={errors.city} />
              </>
            )}
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">
                Notes <span className="font-normal text-mute">(optional)</span>
              </span>
              <textarea name="notes" rows={3} className="field" placeholder="Height, fit questions, gift wrap…" />
            </label>
          </fieldset>

          <button type="submit" className="btn w-full bg-[#1f7a4d] text-white hover:bg-[#17643e]">
            <WhatsAppIcon /> Send order on WhatsApp · {formatNaira(subtotal)}
          </button>
        </form>

        <aside className="h-fit border border-line bg-white p-5 lg:sticky lg:top-24">
          <div className="flex items-baseline justify-between">
            <p className="display text-3xl">Your bag</p>
            <p className="text-sm text-mute">
              {items} {items === 1 ? "piece" : "pieces"}
            </p>
          </div>
          <BagLines />
          <dl className="space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-mute">Subtotal</dt>
              <dd className="tabular-nums">{formatNaira(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mute">{method === "pickup" ? "Pick-up" : "Delivery"}</dt>
              <dd>{method === "pickup" ? "Free" : "Confirmed on WhatsApp"}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-base font-bold">
              <dt>Total {method !== "pickup" && <span className="font-normal text-mute">(before delivery)</span>}</dt>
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
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <input id={id} className={`field ${error ? "border-red" : ""}`} aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} {...props} />
      {error && (
        <p id={`${id}-e`} className="mt-1 text-sm text-red">
          {error}
        </p>
      )}
    </div>
  );
}
