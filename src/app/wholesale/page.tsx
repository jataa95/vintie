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
      <section className="relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[1.2fr_1fr]">
          <div className="slats flex flex-col justify-end px-4 pb-12 pt-14 sm:px-6 lg:px-10 lg:pb-16 lg:pt-24">
            <p className="label text-mute">Vintie / Wholesale &amp; trade</p>
            <h1 className="display mt-5 text-[15vw] sm:text-8xl xl:text-9xl">
              Buy by
              <br />
              the rail<span className="text-red">.</span>
            </h1>
            <p className="mt-8 max-w-lg text-mute">
              Vintie sells retail and wholesale. Boutiques, uniform buyers and corporate gifting teams across Nigeria buy from us. Send an enquiry and we will reply with a quote.
            </p>
          </div>
          <div className="relative min-h-[380px]">
            <Image src="/media/products/jacquard-tee-duo.webp" alt="Vintie tees on the rail" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <ol className="mx-auto grid max-w-[1600px] sm:grid-cols-3">
          {points.map((p) => (
            <li key={p.n} className="border-line px-4 py-10 sm:border-r sm:px-6 sm:last:border-r-0 lg:px-10 max-sm:border-b max-sm:last:border-b-0">
              <p className="label text-red">{p.n}</p>
              <p className="display mt-6 text-2xl">{p.title}</p>
              <p className="mt-3 max-w-xs text-sm text-mute">{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-10 lg:py-24">
        <div>
          <p className="label text-mute">Enquiry</p>
          <h2 className="display mt-5 text-4xl sm:text-6xl">Request a quote</h2>
          <p className="mt-5 max-w-sm text-mute">The form writes a WhatsApp message for you. Nothing is sent until you press send in WhatsApp.</p>
        </div>
        <WholesaleForm />
      </section>
    </>
  );
}
