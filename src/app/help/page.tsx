import type { Metadata } from "next";
import { SizeGuideTable } from "@/components/size-guide";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Help: sizes, delivery & FAQs",
  description: "Vintie size guide, delivery and pick-up information, and answers to common questions.",
};

const faqs = [
  {
    q: "How do I pay?",
    a: "Send your order from the checkout. We confirm stock and the total on WhatsApp, then you pay by bank transfer. In the store you can pay on the spot.",
  },
  {
    q: "Do you deliver outside Lagos?",
    a: "Yes, we deliver nationwide. The fee depends on your location and we confirm it before you pay.",
  },
  {
    q: "Can I try things on first?",
    a: `Yes. Everything on the site is on the rail at ${site.address.line1}, ${site.address.line2}. You can also order online and pick up in store for free.`,
  },
  {
    q: "What sizes do you carry?",
    a: "Every style comes in M, L, XL and 2XL. If you are unsure, send us your height and usual size and we will help.",
  },
  {
    q: "Is everything really ₦35,000?",
    a: "Yes. Every tee, polo, henley and sweatshirt on the site is ₦35,000 a piece. For bulk orders, ask about wholesale pricing.",
  },
  {
    q: "Can I swap a size?",
    a: "Message us on WhatsApp as soon as your order arrives and we will talk you through your options. Keep the piece unworn with tags on until we reply.",
  },
];

export default function HelpPage() {
  return (
    <>
      <section className="slats border-b border-line">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:py-20">
          <p className="eyebrow text-red">Help</p>
          <h1 className="display mt-3 text-7xl sm:text-8xl">Good to know</h1>
          <nav className="mt-8 flex flex-wrap gap-2" aria-label="Help sections">
            {[
              ["#size-guide", "Size guide"],
              ["#delivery", "Delivery & pick-up"],
              ["#faq", "FAQs"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="rounded-full border border-ink px-4 py-2 text-sm font-semibold hover:bg-ink hover:text-white">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] divide-y divide-line px-4 sm:px-6">
        <section id="size-guide" className="grid scroll-mt-24 gap-8 py-16 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="display text-5xl">Size guide</h2>
          <div className="max-w-xl">
            <SizeGuideTable />
          </div>
        </section>

        <section id="delivery" className="grid scroll-mt-24 gap-8 py-16 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="display text-5xl">Delivery &amp; pick-up</h2>
          <div className="grid max-w-xl gap-6 sm:grid-cols-2">
            <div className="border border-line bg-white p-5">
              <p className="font-semibold">Pick up in Yaba</p>
              <p className="mt-1 text-sm text-mute">
                Free. {site.address.line1}, {site.address.line2}. We message you when it is ready.
              </p>
            </div>
            <div className="border border-line bg-white p-5">
              <p className="font-semibold">Within Lagos</p>
              <p className="mt-1 text-sm text-mute">Dispatch rider to your door. Fee confirmed on WhatsApp.</p>
            </div>
            <div className="border border-line bg-white p-5 sm:col-span-2">
              <p className="font-semibold">Nationwide</p>
              <p className="mt-1 text-sm text-mute">We ship to every state. Fee and timing confirmed on WhatsApp before you pay.</p>
            </div>
          </div>
        </section>

        <section id="faq" className="grid scroll-mt-24 gap-8 py-16 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="display text-5xl">FAQs</h2>
          <div className="max-w-xl divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-xl text-red transition group-open:rotate-45">+</span>
                </summary>
                <p className="pb-5 text-mute">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="py-16 text-center">
          <p className="text-mute">Still stuck?</p>
          <a href={whatsappLink("Hi Vintie, I have a question.")} target="_blank" rel="noreferrer" className="btn btn-ink mt-4">
            Chat with us on WhatsApp
          </a>
        </section>
      </div>
    </>
  );
}
