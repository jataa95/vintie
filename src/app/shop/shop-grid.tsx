"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { CloseIcon, SearchIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { allColourNames, categories, products, type Category } from "@/lib/products";
import { whatsappLink } from "@/lib/site";

type Sort = "featured" | "az" | "colours";

const sorts: { id: Sort; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "colours", label: "Most colours" },
  { id: "az", label: "A – Z" },
];

export function ShopGrid() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [dense, setDense] = useState(false);

  const category = (params.get("c") as Category | null) ?? null;
  const colour = params.get("colour");
  const q = params.get("q") ?? "";
  const sort = (params.get("sort") as Sort | null) ?? "featured";

  function update(next: Record<string, string | null>) {
    const sp = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      if (v === null || v === "") sp.delete(k);
      else sp.set(k, v);
    }
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const colours = useMemo(() => allColourNames(), []);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    let out = products.filter((p) => {
      if (category && p.category !== category) return false;
      if (colour && !p.colours.some((c) => c.name === colour)) return false;
      if (term) {
        const hay = [p.name, p.category, p.blurb, ...p.colours.map((c) => c.name)].join(" ").toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
    out = [...out].sort((a, b) => {
      if (sort === "az") return a.name.localeCompare(b.name);
      if (sort === "colours") return b.colours.length - a.colours.length || a.rank - b.rank;
      return a.rank - b.rank;
    });
    // When a colour is picked, lead each card with that colourway.
    if (colour) {
      out = out.map((p) => {
        const i = p.colours.findIndex((c) => c.name === colour);
        if (i <= 0) return p;
        return { ...p, colours: [p.colours[i], ...p.colours.filter((_, j) => j !== i)] };
      });
    }
    return out;
  }, [category, colour, q, sort]);

  const activeFilters = [category, colour, q].filter(Boolean).length;
  const tabs: { id: Category | null; label: string; count: number }[] = [
    { id: null, label: "All", count: products.length },
    ...categories.map((c) => ({ id: c.id, label: c.label, count: products.filter((p) => p.category === c.id).length })),
  ];

  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-24 sm:px-6 lg:px-10">
      <div className="sticky top-16 z-30 -mx-4 border-b border-line bg-bg/90 px-4 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 py-3">
          <div className="no-scrollbar -mx-1 flex flex-1 gap-5 overflow-x-auto px-1" role="tablist" aria-label="Category">
            {tabs.map((t) => {
              const on = category === t.id;
              return (
                <button
                  key={t.label}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => update({ c: t.id })}
                  className={`label relative flex shrink-0 items-start gap-1 py-2 transition ${on ? "text-fg" : "text-mute hover:text-fg"}`}
                >
                  {t.label}
                  <sup className="text-[0.55rem]">{t.count}</sup>
                  <span className={`absolute inset-x-0 -bottom-3 h-0.5 bg-red transition ${on ? "scale-x-100" : "scale-x-0"}`} />
                </button>
              );
            })}
          </div>

          <div className="flex w-full items-center gap-2 sm:w-auto">
            <label className="relative flex h-10 flex-1 items-center sm:flex-none">
              <SearchIcon className="pointer-events-none absolute left-3 size-4 text-mute" />
              <input
                type="search"
                value={q}
                onChange={(e) => update({ q: e.target.value })}
                placeholder="Search"
                className="h-10 w-full border border-line bg-surface pl-9 pr-3 text-sm outline-none focus:border-fg sm:w-48"
                aria-label="Search the shop"
              />
            </label>
            <label className="label flex h-10 items-center gap-2 border border-line bg-surface px-3">
              <span className="text-mute">Sort</span>
              <select value={sort} onChange={(e) => update({ sort: e.target.value === "featured" ? null : e.target.value })} className="bg-transparent text-fg outline-none">
                {sorts.map((s) => (
                  <option key={s.id} value={s.id} className="bg-surface">
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
            <div className="label hidden h-10 items-center border border-line xl:flex" role="group" aria-label="Grid density">
              <button type="button" onClick={() => setDense(false)} aria-pressed={!dense} className={`h-full px-3 ${!dense ? "bg-fg text-bg" : "text-mute hover:text-fg"}`}>
                4
              </button>
              <button type="button" onClick={() => setDense(true)} aria-pressed={dense} className={`h-full px-3 ${dense ? "bg-fg text-bg" : "text-mute hover:text-fg"}`}>
                6
              </button>
            </div>
          </div>
        </div>

        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-line py-2.5">
          <span className="label mr-2 shrink-0 text-[0.62rem] text-mute">Colour</span>
          {colours.map((c) => {
            const on = colour === c.name;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => update({ colour: on ? null : c.name })}
                aria-pressed={on}
                className={`label flex shrink-0 items-center gap-1.5 border py-1 pl-1 pr-2.5 text-[0.62rem] transition ${
                  on ? "border-fg bg-fg text-bg" : "border-line text-mute hover:border-line-strong hover:text-fg"
                }`}
              >
                <span className="size-3.5 rounded-full ring-1 ring-white/15" style={{ backgroundColor: c.hex }} />
                {c.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between py-6">
        <p className="label text-mute">
          Showing <span className="text-fg">{list.length}</span> {list.length === 1 ? "style" : "styles"}
        </p>
        {activeFilters > 0 && (
          <button type="button" onClick={() => update({ c: null, colour: null, q: null })} className="label inline-flex items-center gap-1.5 text-mute hover:text-red">
            <CloseIcon className="size-3.5" /> Clear filters
          </button>
        )}
      </div>

      {list.length === 0 ? (
        <div className="slats flex flex-col items-center gap-5 border border-line py-24 text-center">
          <p className="display text-4xl sm:text-5xl">Not on the rail.</p>
          <p className="max-w-sm text-mute">No styles match those filters. New stock lands often, so ask us what&apos;s coming.</p>
          <a href={whatsappLink("Hi Vintie, what new styles do you have in?")} target="_blank" rel="noreferrer" className="btn btn-solid">
            Ask on WhatsApp
          </a>
        </div>
      ) : (
        <div className={`grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-3 lg:gap-x-4 ${dense ? "xl:grid-cols-6" : "xl:grid-cols-4"}`}>
          {list.map((p, i) => (
            <ProductCard key={`${p.slug}-${colour ?? ""}`} product={p} priority={i < 4} />
          ))}
        </div>
      )}
    </div>
  );
}
