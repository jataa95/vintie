"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { categories } from "@/lib/products";
import { whatsappLink } from "@/lib/site";

export function WholesaleForm() {
  const [picked, setPicked] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  function toggle(id: string) {
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = String(d.get("name") ?? "").trim();
    const business = String(d.get("business") ?? "").trim();
    const city = String(d.get("city") ?? "").trim();
    const qty = String(d.get("qty") ?? "").trim();
    const details = String(d.get("details") ?? "").trim();
    if (!name || !qty || picked.length === 0) {
      setError("Please add your name, at least one style and a rough quantity.");
      return;
    }
    setError(null);
    const styles = categories.filter((c) => picked.includes(c.id)).map((c) => c.label).join(", ");
    const msg = [
      "Hi Vintie, wholesale enquiry:",
      "",
      `Name: ${name}`,
      business ? `Business: ${business}` : null,
      city ? `Location: ${city}` : null,
      `Styles: ${styles}`,
      `Quantity: ${qty}`,
      details ? `Details: ${details}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener");
  }

  return (
    <form onSubmit={submit} noValidate className="mt-8 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Your name</span>
          <input name="name" className="field" autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">
            Business <span className="font-normal text-mute">(optional)</span>
          </span>
          <input name="business" className="field" autoComplete="organization" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">City / State</span>
          <input name="city" className="field" placeholder="e.g. Ibadan" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Rough quantity</span>
          <input name="qty" className="field" placeholder="e.g. 40 pieces" />
        </label>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Styles you want</legend>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={picked.includes(c.id)}
              onClick={() => toggle(c.id)}
              className={`h-10 rounded-full px-4 text-sm font-semibold transition ${
                picked.includes(c.id) ? "bg-ink text-white" : "border border-line bg-white hover:border-ink"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">
          Colours, sizes or anything else <span className="font-normal text-mute">(optional)</span>
        </span>
        <textarea name="details" rows={4} className="field" placeholder="e.g. 20 black henleys in L and XL, 20 navy zip polos" />
      </label>

      {error && (
        <p className="text-sm text-red" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn-ink w-full sm:w-auto">
        <WhatsAppIcon /> Send enquiry on WhatsApp
      </button>
    </form>
  );
}
