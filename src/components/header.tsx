"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { categories, products } from "@/lib/products";
import { formatNaira, site, whatsappLink } from "@/lib/site";
import { actions, useStore } from "@/lib/store";
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./logo";
import { StoreStatus } from "./store-status";

const nav = [
  { href: "/shop", label: "Shop all" },
  ...categories.map((c) => ({ href: `/shop?c=${c.id}`, label: c.label })),
  { href: "/wholesale", label: "Wholesale" },
  { href: "/#visit", label: "Visit" },
];

export function Header() {
  const bagCount = useStore((s) => s.bag.reduce((n, l) => n + l.qty, 0));
  const savedCount = useStore((s) => s.saved.length);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const pathname = usePathname();

  // Close overlays on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenu(false);
    setSearch(false);
  }

  return (
    <>
      <div className="bg-ink text-white">
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between gap-4 px-4 text-[0.72rem] sm:px-6">
          <StoreStatus className="text-white/80" />
          <p className="hidden text-white/80 md:block">Nationwide delivery · Free pick-up in Yaba</p>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-white/80 hover:text-white">
            <WhatsAppIcon className="size-3.5" />
            <span className="hidden sm:inline">Order on WhatsApp ·</span> {site.phoneDisplay}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6">
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="-ml-2 p-2 lg:hidden"
              onClick={() => setMenu(true)}
              aria-label="Open menu"
            >
              <MenuIcon />
            </button>
            <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
              {nav.slice(0, 5).map((n) => (
                <Link key={n.href} href={n.href} className="link-underline text-[0.78rem] font-semibold uppercase tracking-[0.12em]">
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link href="/" className="text-[1.65rem]" aria-label="Vintie home">
            <Logo />
          </Link>

          <div className="flex items-center justify-end gap-0.5 sm:gap-2">
            <nav className="mr-4 hidden items-center gap-6 xl:flex" aria-label="Secondary">
              {nav.slice(5).map((n) => (
                <Link key={n.href} href={n.href} className="link-underline text-[0.78rem] font-semibold uppercase tracking-[0.12em]">
                  {n.label}
                </Link>
              ))}
            </nav>
            <button type="button" className="p-2" onClick={() => setSearch(true)} aria-label="Search">
              <SearchIcon />
            </button>
            <Link href="/saved" className="relative p-2" aria-label={`Saved items (${savedCount})`}>
              <HeartIcon />
              <Count n={savedCount} />
            </Link>
            <button
              type="button"
              className="relative -mr-2 p-2"
              onClick={() => actions.openBag(true)}
              aria-label={`Open bag (${bagCount} items)`}
            >
              <BagIcon />
              <Count n={bagCount} red />
            </button>
          </div>
        </div>
      </header>

      {menu && <MobileMenu onClose={() => setMenu(false)} />}
      {search && <SearchOverlay onClose={() => setSearch(false)} />}
    </>
  );
}

function Count({ n, red = false }: { n: number; red?: boolean }) {
  if (!n) return null;
  return (
    <span
      className={`absolute right-0.5 top-0.5 grid min-w-4 place-items-center rounded-full px-1 text-[0.6rem] font-bold leading-4 text-white ${red ? "bg-red" : "bg-ink"}`}
    >
      {n}
    </span>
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

function MobileMenu({ onClose }: { onClose: () => void }) {
  useLockScroll();
  useEscape(onClose);
  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="absolute inset-0 animate-fade bg-ink/40" onClick={onClose} />
      <div className="slats absolute inset-y-0 left-0 flex w-[86%] max-w-sm animate-[rise_0.5s_var(--ease-out-soft)_both] flex-col bg-paper">
        <div className="flex h-16 items-center justify-between border-b border-line px-4">
          <span className="text-2xl">
            <Logo />
          </span>
          <button type="button" onClick={onClose} className="p-2" aria-label="Close menu">
            <CloseIcon />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-4 py-6" aria-label="Mobile">
          <ul className="space-y-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={onClose} className="display block py-2 text-4xl hover:text-red">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/saved" onClick={onClose} className="display block py-2 text-4xl hover:text-red">
                Saved
              </Link>
            </li>
          </ul>
        </nav>
        <div className="space-y-3 border-t border-line p-4 text-sm">
          <StoreStatus />
          <p className="text-mute">
            {site.address.line1}, {site.address.line2}
          </p>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-ink w-full">
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
        </div>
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
      <div className="absolute inset-0 animate-fade bg-ink/50" onClick={onClose} />
      <div className="relative animate-[rise_0.45s_var(--ease-out-soft)_both] bg-paper">
        <div className="mx-auto max-w-3xl px-4 pb-8 pt-6 sm:px-6">
          <div className="flex items-center gap-3 border-b-2 border-ink pb-3">
            <SearchIcon className="size-6" />
            <input
              ref={input}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search polos, tees, colours…"
              className="w-full bg-transparent text-2xl font-semibold outline-none placeholder:text-mute/60 sm:text-3xl"
              aria-label="Search products"
            />
            <button type="button" onClick={onClose} className="p-2" aria-label="Close search">
              <CloseIcon />
            </button>
          </div>

          {!q && (
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="eyebrow mr-2 self-center text-mute">Try</span>
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setQ(s)}
                  className="rounded-full border border-line px-4 py-1.5 text-sm hover:border-ink"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {q && (
            <div className="mt-6">
              <p className="eyebrow mb-4 text-mute">
                {results.length} {results.length === 1 ? "result" : "results"}
              </p>
              {results.length === 0 ? (
                <p className="text-mute">
                  Nothing matches “{q}”. Try a colour or a style, or{" "}
                  <a className="underline" href={whatsappLink(`Hi Vintie, do you have ${q}?`)} target="_blank" rel="noreferrer">
                    ask us on WhatsApp
                  </a>
                  .
                </p>
              ) : (
                <ul className="grid max-h-[60vh] gap-3 overflow-y-auto sm:grid-cols-2">
                  {results.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/shop/${p.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-4 bg-white p-2 pr-4 transition hover:bg-paper-2"
                      >
                        <Image
                          src={p.colours[0].images[0]}
                          alt=""
                          width={72}
                          height={96}
                          className="h-24 w-[72px] object-cover"
                        />
                        <span className="min-w-0">
                          <span className="block truncate font-semibold">{p.name}</span>
                          <span className="block text-sm text-mute">
                            {p.colours.length} {p.colours.length === 1 ? "colour" : "colours"} · {formatNaira(p.price)}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
