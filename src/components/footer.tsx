import Link from "next/link";
import { categories } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="slats-dark bg-concrete text-white">
      <div className="mx-auto max-w-[1440px] px-4 pt-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <span className="text-5xl">
              <Logo tone="white" withTagline />
            </span>
            <p className="mt-6 max-w-xs text-sm text-white/60">
              Menswear for people who like their clothes quiet and well made. Retail and wholesale from Yaba, Lagos.
            </p>
            <div className="mt-6 flex gap-2">
              <a href={site.instagram} target="_blank" rel="noreferrer" className="grid size-10 place-items-center border border-white/20 hover:border-white" aria-label="Vintie on Instagram">
                <InstagramIcon />
              </a>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="grid size-10 place-items-center border border-white/20 hover:border-white" aria-label="Chat with Vintie on WhatsApp">
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          <FooterCol title="Shop">
            <FooterLink href="/shop">Shop all</FooterLink>
            {categories.map((c) => (
              <FooterLink key={c.id} href={`/shop?c=${c.id}`}>
                {c.label}
              </FooterLink>
            ))}
            <FooterLink href="/wholesale">Wholesale</FooterLink>
          </FooterCol>

          <FooterCol title="Help">
            <FooterLink href="/help#size-guide">Size guide</FooterLink>
            <FooterLink href="/help#delivery">Delivery &amp; pick-up</FooterLink>
            <FooterLink href="/help#faq">FAQs</FooterLink>
            <FooterLink href="/saved">Saved items</FooterLink>
            <FooterLink href="/checkout">Checkout</FooterLink>
          </FooterCol>

          <FooterCol title="Visit">
            <li className="text-sm text-white/70">
              {site.address.line1}
              <br />
              {site.address.line2}
            </li>
            <li className="text-sm text-white/70">
              Mon–Sat 10am–8pm
              <br />
              Sun 1pm–8pm
            </li>
            <li>
              <a href={`tel:+${site.phoneIntl}`} className="text-sm text-white/70 hover:text-white">
                {site.phoneDisplay}
              </a>
            </li>
          </FooterCol>
        </div>

        <p
          aria-hidden
          className="display pointer-events-none mt-16 select-none overflow-hidden whitespace-nowrap text-[22vw] leading-[0.78] text-white/[0.06]"
        >
          Vintie Lagos
        </p>

        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>© Vintie®. Accessories | Wears. Yaba, Lagos.</p>
          <p>
            Site by{" "}
            <a href="https://ojdzn.vercel.app" target="_blank" rel="noreferrer" className="text-white/70 hover:text-white">
              oj.dzn
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow mb-4 text-white/40">{title}</p>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-white/70 hover:text-white">
        {children}
      </Link>
    </li>
  );
}
