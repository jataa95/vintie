import type { Metadata } from "next";
import Image from "next/image";
import { WholesaleForm } from "./wholesale-form";

export const metadata: Metadata = {
  title: "Wholesale",
  description: "Buy Vintie polos, henleys, tees and sweatshirts wholesale for your store or team. Request a quote on WhatsApp.",
};

const points = [
  { n: "01", title: "Tell us what you need", body: "Styles, colours, sizes and rough quantities. A rough idea is fine." },
  { n: "02", title: "Get a quote", body: "We confirm stock and send you a price for your order on WhatsApp." },
  { n: "03", title: "Collect or ship", body: "Pick up in Yaba or we arrange delivery anywhere in Nigeria." },
];

export default function WholesalePage() {
  return (
    <>
      <section className="slats border-b border-line">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:py-20">
          <div>
            <p className="eyebrow text-red">Wholesale &amp; trade</p>
            <h1 className="display mt-3 text-7xl sm:text-8xl lg:text-9xl">
              Buy by
              <br />
              the rail.
            </h1>
            <p className="mt-6 max-w-lg text-mute">
              Vintie sells retail and wholesale. Boutiques, uniform buyers and corporate gifting teams across Nigeria buy from us. Send an enquiry and we will reply with a quote.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
            <Image src="/media/products/jacquard-tee-duo.webp" alt="Vintie tees on the rail" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6">
        <ol className="grid gap-px bg-line sm:grid-cols-3">
          {points.map((p) => (
            <li key={p.n} className="bg-paper p-6">
              <p className="display text-5xl text-red">{p.n}</p>
              <p className="mt-4 font-semibold">{p.title}</p>
              <p className="mt-1 text-sm text-mute">{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-24 sm:px-6">
        <h2 className="display text-5xl">Request a quote</h2>
        <WholesaleForm />
      </section>
    </>
  );
}
