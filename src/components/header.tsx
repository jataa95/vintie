"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { categories, categoryCount, categoryImage, products } from "@/lib/products";
import { formatNaira, site, whatsappLink } from "@/lib/site";
import { actions, useStore } from "@/lib/store";
import { ArrowIcon, CloseIcon, HeartIcon, InstagramIcon, SearchIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./logo";
import { StoreStatus } from "./store-status";

const menuLinks = [
  { href: "/shop", label: "Shop all", meta: `${products.length} styles`, image: "/media/products/lifestyle-full.webp" },
  ...categories.map((c) => ({
    href: `/shop?c=${c.id}`,
    label: c.label,
    meta: `${categoryCount(c.id)} ${categoryCount(c.id) === 1 ? "style" : "styles"}`,
    image: categoryImage[c.id],
  })),
  { href: "/wholesale", label: "Wholesale", meta: "Trade", image: "/media/products/jacquard-tee-charcoal-hanger.webp" },
  { href: "/#visit", label: "Visit Yaba", meta: "Store", image: "/media/products/textured-polo-sand-hanger.webp" },
];

function subscribeScroll(cb: () => void) {
  window.addEventListener("scroll", cb, { passive: true });
  window.addEventListener("resize", cb);
  return () => {
    window.removeEventListener("scroll", cb);
    window.removeEventListener("resize", cb);
  };
}

/** True once the page has scrolled past the full-height hero. */
function usePastHero() {
  return useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > window.innerHeight - 96,
    () => false,
  );
}

export function Header() {
  const bagCount = useStore((s) => s.bag.reduce((n, l) => n + l.qty, 0));
  const savedCount = useStore((s) => s.saved.length);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const pathname = usePathname();
  const pastHero = usePastHero();
  const overHero = pathname === "/" && !pastHero;

  // Close overlays on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenu(false);
    setSearch(false);
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500 ${
          overHero ? "border-transparent text-white" : "border-line bg-bg/85 text-fg backdrop-blur-xl"
        }`}
      >
        <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-7">
            <button
              type="button"
              onClick={() => setMenu(true)}
              className="label -ml-1 inline-flex items-center gap-2.5 p-1 hover:opacity-70"
              aria-label="Open menu"
              aria-expanded={menu}
            >
              <span className="flex w-5 flex-col gap-[5px]" aria-hidden>
                <span className="h-px w-full bg-current" />
                <span className="h-px w-3/5 bg-current" />
              </span>
              <span className="hidden sm:inline">Menu</span>
            </button>
            <nav className="label hidden items-center gap-6 lg:flex" aria-label="Main">
              <Link href="/shop" className="link-underline">
                Shop
              </Link>
              <Link href="/shop?c=polos" className="link-underline">
                Polos
              </Link>
              <Link href="/wholesale" className="link-underline">
                Wholesale
              </Link>
            </nav>
          </div>

          <Link href="/" className="text-[1.45rem] sm:text-[1.65rem]" aria-label="Vintie home">
            <Logo />
          </Link>

          <div className="flex items-center justify-end gap-0.5 sm:gap-2">
            <span className="label mr-4 hidden opacity-80 xl:block">
              <StoreStatus />
            </span>
            <button type="button" className="label inline-flex items-center gap-2 p-2 hover:opacity-70" onClick={() => setSearch(true)} aria-label="Search">
              <SearchIcon className="size-[18px]" />
              <span className="hidden lg:inline">Search</span>
            </button>
            <Link href="/saved" className="relative p-2 hover:opacity-70" aria-label={`Saved items (${savedCount})`}>
              <HeartIcon className="size-[18px]" filled={savedCount > 0} />
              {savedCount > 0 && <span className="absolute -right-0.5 top-0 font-mono text-[0.6rem] font-semibold">{savedCount}</span>}
            </Link>
            <button
              type="button"
              className={`label -mr-1 ml-1.5 inline-flex h-9 items-center gap-2 border pl-3 pr-1.5 transition ${
                overHero ? "border-white/40 hover:bg-white hover:text-black" : "border-line-strong hover:bg-fg hover:text-bg"
              }`}
              onClick={() => actions.openBag(true)}
              aria-label={`Open bag (${bagCount} items)`}
            >
              Bag
              <span className={`grid h-6 min-w-6 place-items-center px-1 ${bagCount ? "bg-red text-white" : "bg-current/10"}`}>{bagCount}</span>
            </button>
          </div>
        </div>
      </header>
      {pathname !== "/" && <div aria-hidden className="h-16" />}

      {menu && <MenuOverlay onClose={() => setMenu(false)} />}
      {search && <SearchOverlay onClose={() => setSearch(false)} />}
    </>
  );
}

function useLockScroll() {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);
}

function useEscape(onClose: () => void) {
  useEffect(() => {
    const fn = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [onClose]);
}

function MenuOverlay({ onClose }: { onClose: () => void }) {
  useLockScroll();
  useEscape(onClose);
  const [preview, setPreview] = useState(0);

  return (
    <div className="fixed inset-0 z-50 flex animate-drop flex-col overflow-y-auto bg-bg text-fg" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="mx-auto grid h-16 w-full max-w-[1600px] shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b border-line px-4 sm:px-6 lg:px-10">
        <button type="button" onClick={onClose} className="label -ml-1 inline-flex items-center gap-2.5 justify-self-start p-1 hover:text-red" aria-label="Close menu">
          <CloseIcon className="size-5" />
          <span className="hidden sm:inline">Close</span>
        </button>
        <Link href="/" onClick={onClose} className="text-[1.45rem] sm:text-[1.65rem]" aria-label="Vintie home">
          <Logo />
        </Link>
        <span />
      </div>

      <div className="mx-auto grid w-full max-w-[1600px] flex-1 gap-10 px-4 py-6 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:px-10 lg:py-10">
        <nav aria-label="Menu">
          <ul className="border-t border-line">
            {menuLinks.map((l, i) => (
              <li key={l.href} className="border-b border-line">
                <Link
                  href={l.href}
                  onClick={onClose}
                  onMouseEnter={() => setPreview(i)}
                  onFocus={() => setPreview(i)}
                  className="group flex items-center gap-4 py-3 sm:py-4"
                  style={{ animation: `rise 0.7s var(--ease-out-soft) ${100 + i * 45}ms both` }}
                >
                  <span className="label w-6 shrink-0 text-mute">0{i + 1}</span>
                  <span
                    className={`display text-[2rem] transition-colors group-hover:text-red sm:text-6xl xl:text-[4.25rem] ${
                      preview === i ? "lg:text-fg" : "lg:text-fg/30"
                    }`}
                  >
                    {l.label}
                  </span>
                  <span className="label ml-auto hidden shrink-0 text-mute sm:inline">{l.meta}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative hidden overflow-hidden bg-surface lg:block">
          {menuLinks.map((l, i) => (
            <Image
              key={l.href}
              src={l.image}
              alt=""
              fill
              sizes="35vw"
              className={`object-cover transition duration-700 ease-[var(--ease-out-soft)] ${i === preview ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
            />
          ))}
          <span className="label absolute bottom-4 left-4 bg-bg px-2 py-1">{menuLinks[preview].label}</span>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1600px] shrink-0 gap-6 border-t border-line px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:items-center lg:px-10">
        <div className="label space-y-1.5 text-mute">
          <StoreStatus className="text-fg" />
          <p>
            {site.address.line1}, {site.address.line2}
          </p>
        </div>
        <ul className="label flex flex-wrap gap-x-5 gap-y-1.5 text-mute">
          <li>
            <Link href="/help#size-guide" onClick={onClose} className="hover:text-fg">
              Size guide
            </Link>
          </li>
          <li>
            <Link href="/help#delivery" onClick={onClose} className="hover:text-fg">
              Delivery
            </Link>
          </li>
          <li>
            <Link href="/help#faq" onClick={onClose} className="hover:text-fg">
              FAQs
            </Link>
          </li>
          <li>
            <Link href="/saved" onClick={onClose} className="hover:text-fg">
              Saved
            </Link>
          </li>
        </ul>
        <a href={site.instagram} target="_blank" rel="noreferrer" className="label inline-flex items-center gap-2 text-mute hover:text-fg">
          <InstagramIcon className="size-4" /> {site.instagramHandle}
        </a>
        <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-whatsapp lg:justify-self-end">
          <WhatsAppIcon /> {site.phoneDisplay}
        </a>
      </div>
    </div>
  );
}

function SearchOverlay({ onClose }: { onClose: () => void }) {
  useLockScroll();
  useEscape(onClose);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => input.current?.focus(), []);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return products.filter((p) =>
      [p.name, p.category, p.blurb, ...p.colours.map((c) => c.name)].join(" ").toLowerCase().includes(term),
    );
  }, [q]);

  const suggestions = ["Polo", "Henley", "Black", "Cream", "Textured", "Sweatshirt"];

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Search">
      <div className="absolute inset-0 animate-fade bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative animate-drop border-b border-line bg-bg text-fg">
        <div className="mx-auto max-w-[1600px] px-4 pb-10 pt-5 sm:px-6 lg:px-10">
          <div className="flex items-center gap-4 border-b border-line-strong pb-4">
            <SearchIcon className="size-6 shrink-0 text-mute" />
            <input
              ref={input}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search the rail"
              className="display w-full min-w-0 bg-transparent text-3xl outline-none placeholder:text-fg/20 sm:text-5xl"
              aria-label="Search products"
            />
            <button type="button" onClick={onClose} className="label inline-flex shrink-0 items-center gap-2 p-2 hover:text-red" aria-label="Close search">
              <CloseIcon />
              <span className="hidden sm:inline">Esc</span>
            </button>
          </div>

          {!q && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="label mr-2 text-mute">Try</span>
              {suggestions.map((s) => (
                <button key={s} type="button" onClick={() => setQ(s)} className="label border border-line px-3 py-2 hover:border-fg">
                  {s}
                </button>
              ))}
            </div>
          )}

          {q && (
            <div className="mt-6">
              <p className="label mb-4 text-mute">
                {results.length} {results.length === 1 ? "result" : "results"}
              </p>
              {results.length === 0 ? (
                <p className="text-mute">
                  Nothing matches “{q}”. Try a colour or a style, or{" "}
                  <a className="text-fg underline" href={whatsappLink(`Hi Vintie, do you have ${q}?`)} target="_blank" rel="noreferrer">
                    ask us on WhatsApp
                  </a>
                  .
                </p>
              ) : (
                <ul className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
                  {results.map((p) => (
                    <li key={p.slug} className="w-40 shrink-0 sm:w-48">
                      <Link href={`/shop/${p.slug}`} onClick={onClose} className="group block">
                        <span className="relative block aspect-[3/4] overflow-hidden bg-surface">
                          <Image src={p.colours[0].images[0]} alt="" fill sizes="192px" className="object-cover transition duration-500 group-hover:scale-105" />
                        </span>
                        <span className="mt-2 block truncate text-sm font-semibold">{p.name}</span>
                        <span className="label block text-mute">
                          {p.colours.length} {p.colours.length === 1 ? "colour" : "colours"} · {formatNaira(p.price)}
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li className="w-40 shrink-0 sm:w-48">
                    <Link
                      href={`/shop?q=${encodeURIComponent(q)}`}
                      onClick={onClose}
                      className="label flex aspect-[3/4] flex-col items-center justify-center gap-3 border border-line text-mute hover:border-fg hover:text-fg"
                    >
                      <ArrowIcon className="size-6" /> See all in shop
                    </Link>
                  </li>
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
