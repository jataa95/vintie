"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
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

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-24 sm:px-6">
      <div className="sticky top-16 z-30 -mx-4 border-b border-line bg-paper/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <div className="-mx-1 flex flex-1 gap-1.5 overflow-x-auto px-1 py-0.5">
            <Chip active={!category} onClick={() => update({ c: null })}>
              All <span className="text-current/60">{products.length}</span>
            </Chip>
            {categories.map((c) => (
              <Chip key={c.id} active={category === c.id} onClick={() => update({ c: category === c.id ? null : c.id })}>
                {c.label} <span className="opacity-50">{products.filter((p) => p.category === c.id).length}</span>
              </Chip>
            ))}
          </div>

          <label className="relative flex h-10 items-center">
            <SearchIcon className="pointer-events-none absolute left-3 size-4 text-mute" />
            <input
              type="search"
              value={q}
              onChange={(e) => update({ q: e.target.value })}
              placeholder="Search"
              className="h-10 w-40 border border-line bg-white pl-9 pr-3 text-sm outline-none focus:border-ink sm:w-52"
              aria-label="Search the shop"
            />
          </label>

          <label className="flex h-10 items-center gap-2 border border-line bg-white px-3 text-sm">
            <span className="text-mute">Sort</span>
            <select value={sort} onChange={(e) => update({ sort: e.target.value === "featured" ? null : e.target.value })} className="bg-transparent font-semibold outline-none">
              {sorts.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-0.5">
          <span className="eyebrow mr-1 shrink-0 text-[0.6rem] text-mute">Colour</span>
          {colours.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => update({ colour: colour === c.name ? null : c.name })}
              aria-pressed={colour === c.name}
              className={`flex shrink-0 items-center gap-1.5 rounded-full border py-1 pl-1 pr-3 text-xs transition ${
                colour === c.name ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"
              }`}
            >
              <span className="size-4 rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between py-5 text-sm">
        <p className="text-mute">
          <span className="font-semibold text-ink">{list.length}</span> {list.length === 1 ? "style" : "styles"}
        </p>
        {activeFilters > 0 && (
          <button type="button" onClick={() => update({ c: null, colour: null, q: null })} className="inline-flex items-center gap-1 text-mute hover:text-red">
            <CloseIcon className="size-4" /> Clear filters
          </button>
        )}
      </div>

      {list.length === 0 ? (
        <div className="slats flex flex-col items-center gap-4 border border-line py-24 text-center">
          <p className="display text-5xl">Not on the rail.</p>
          <p className="max-w-sm text-mute">No styles match those filters. New stock lands often, so ask us what&apos;s coming.</p>
          <a href={whatsappLink("Hi Vintie, what new styles do you have in?")} target="_blank" rel="noreferrer" className="btn btn-ink">
            Ask on WhatsApp
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 lg:gap-x-4 xl:grid-cols-4">
          {list.map((p, i) => (
            <ProductCard key={`${p.slug}-${colour ?? ""}`} product={p} priority={i < 4} />
          ))}
        </div>
      )}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex h-9 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition ${
        active ? "bg-ink text-white" : "border border-line bg-white hover:border-ink"
      }`}
    >
      {children}
    </button>
  );
}
