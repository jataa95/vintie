import type { Metadata } from "next";
import { WhatsAppIcon } from "@/components/icons";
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

const sections = [
  { id: "size-guide", n: "01", label: "Size guide" },
  { id: "delivery", n: "02", label: "Delivery & pick-up" },
  { id: "faq", n: "03", label: "FAQs" },
];

const delivery = [
  { title: "Pick up in Yaba", note: "Free", body: `${site.address.line1}, ${site.address.line2}. We message you when it is ready.` },
  { title: "Within Lagos", note: "Rider", body: "Dispatch rider to your door. Fee confirmed on WhatsApp." },
  { title: "Nationwide", note: "Every state", body: "Fee and timing confirmed on WhatsApp before you pay." },
];

export default function HelpPage() {
  return (
    <div className="mx-auto grid max-w-[1600px] gap-10 px-4 pb-24 pt-14 sm:px-6 lg:grid-cols-[18rem_1fr] lg:gap-16 lg:px-10">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <p className="label text-mute">Vintie / Help</p>
        <h1 className="display mt-5 text-6xl sm:text-7xl lg:text-6xl">
          Good to
          <br />
          know<span className="text-red">.</span>
        </h1>
        <nav className="mt-8 border-t border-line" aria-label="Help sections">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="label flex items-center gap-4 border-b border-line py-3.5 hover:text-red">
              <span className="text-mute">{s.n}</span>
              {s.label}
            </a>
          ))}
        </nav>
        <a href={whatsappLink("Hi Vintie, I have a question.")} target="_blank" rel="noreferrer" className="btn btn-whatsapp mt-6 w-full">
          <WhatsAppIcon /> Ask us
        </a>
      </aside>

      <div className="divide-y divide-line border-y border-line">
        <section id="size-guide" className="scroll-mt-24 py-12 first:pt-10">
          <SectionTitle n="01">Size guide</SectionTitle>
          <div className="mt-8 max-w-2xl">
            <SizeGuideTable />
          </div>
        </section>

        <section id="delivery" className="scroll-mt-24 py-12">
          <SectionTitle n="02">Delivery &amp; pick-up</SectionTitle>
          <div className="mt-8 grid gap-px bg-line sm:grid-cols-3">
            {delivery.map((d) => (
              <div key={d.title} className="bg-bg p-5 sm:p-6">
                <p className="label text-red">{d.note}</p>
                <p className="mt-4 text-lg font-semibold">{d.title}</p>
                <p className="mt-2 text-sm text-mute">{d.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className="scroll-mt-24 py-12">
          <SectionTitle n="03">FAQs</SectionTitle>
          <div className="mt-8 border-t border-line">
            {faqs.map((f, i) => (
              <details key={f.q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center gap-5 py-5 [&::-webkit-details-marker]:hidden">
                  <span className="label w-6 shrink-0 text-mute">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-lg font-semibold">{f.q}</span>
                  <span className="ml-auto font-mono text-xl text-red transition group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pb-6 pl-11 text-mute">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function SectionTitle({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <h2 className="flex items-baseline gap-4">
      <span className="label text-red">{n}</span>
      <span className="display text-3xl sm:text-5xl">{children}</span>
    </h2>
  );
}
