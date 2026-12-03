import Link from "next/link";
import { categories } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";
import { ArrowIcon, InstagramIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./logo";
import { StoreStatus } from "./store-status";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 border-b border-line py-14 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:py-20">
          <h2 className="display text-[11vw] sm:text-7xl lg:text-[5.5rem]">
            Questions?
            <br />
            <span className="text-mute">Just ask.</span>
          </h2>
          <div className="space-y-5 lg:justify-self-end">
            <p className="max-w-sm text-mute">
              Sizes, stock, delivery or a fit check before you buy. We answer on WhatsApp during store hours.
            </p>
            <div className="flex flex-wrap gap-2">
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
                <WhatsAppIcon /> {site.phoneDisplay}
              </a>
              <a href={site.instagram} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <InstagramIcon /> {site.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 py-12 lg:grid-cols-4">
          <FooterCol title="Shop">
            <FooterLink href="/shop">Shop all</FooterLink>
            {categories.map((c) => (
              <FooterLink key={c.id} href={`/shop?c=${c.id}`}>
                {c.label}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Help">
            <FooterLink href="/help#size-guide">Size guide</FooterLink>
            <FooterLink href="/help#delivery">Delivery &amp; pick-up</FooterLink>
            <FooterLink href="/help#faq">FAQs</FooterLink>
            <FooterLink href="/saved">Saved items</FooterLink>
            <FooterLink href="/wholesale">Wholesale</FooterLink>
          </FooterCol>
          <FooterCol title="Store">
            <li className="text-sm text-fg/80">
              {site.address.line1}
              <br />
              {site.address.line2}
            </li>
            <li>
              <a href={site.address.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-fg/80 hover:text-red">
                Directions <ArrowIcon className="size-3.5" />
              </a>
            </li>
          </FooterCol>
          <FooterCol title="Hours">
            <li className="text-sm text-fg/80">Mon–Sat · 10am–8pm</li>
            <li className="text-sm text-fg/80">Sun · 1pm–8pm</li>
            <li className="label pt-1">
              <StoreStatus className="text-mute" />
            </li>
          </FooterCol>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none select-none px-2 text-[19vw] leading-[0.8] text-surface-2">
        <Logo className="w-full justify-center" />
      </div>

      <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-4 py-6 font-mono text-[0.7rem] uppercase tracking-wider text-mute sm:flex-row sm:justify-between sm:px-6 lg:px-10">
        <p>© Vintie® · Accessories | Wears · Yaba, Lagos</p>
        <p>
          Site by{" "}
          <a href="https://ojdzn.vercel.app" target="_blank" rel="noreferrer" className="text-fg/80 hover:text-fg">
            oj.dzn
          </a>
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="label mb-4 text-mute">{title}</p>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="link-underline text-sm text-fg/80 hover:text-fg">
        {children}
      </Link>
    </li>
  );
}
