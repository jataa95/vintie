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
    <form onSubmit={submit} noValidate className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="label mb-2 block">Your name</span>
          <input name="name" className="field" autoComplete="name" />
        </label>
        <label className="block">
          <span className="label mb-2 block">
            Business <span className="text-mute">(optional)</span>
          </span>
          <input name="business" className="field" autoComplete="organization" />
        </label>
        <label className="block">
          <span className="label mb-2 block">City / State</span>
          <input name="city" className="field" placeholder="e.g. Ibadan" />
        </label>
        <label className="block">
          <span className="label mb-2 block">Rough quantity</span>
          <input name="qty" className="field" placeholder="e.g. 40 pieces" />
        </label>
      </div>

      <fieldset>
        <legend className="label mb-2">Styles you want</legend>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => {
            const on = picked.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(c.id)}
                className={`label h-10 border px-4 transition ${on ? "border-fg bg-fg text-bg" : "border-line-strong text-mute hover:border-fg hover:text-fg"}`}
              >
                {on ? "✓ " : "+ "}
                {c.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className="block">
        <span className="label mb-2 block">
          Colours, sizes or anything else <span className="text-mute">(optional)</span>
        </span>
        <textarea name="details" rows={4} className="field" placeholder="e.g. 20 black henleys in L and XL, 20 navy zip polos" />
      </label>

      {error && (
        <p className="text-sm text-red" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn-whatsapp w-full sm:w-auto">
        <WhatsAppIcon /> Send enquiry on WhatsApp
      </button>
    </form>
  );
}
