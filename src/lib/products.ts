export type Category = "polos" | "tees" | "henleys" | "sweatshirts";

export type Colourway = {
  name: string;
  hex: string;
  images: string[];
};

export type Product = {
  slug: string;
  name: string;
  category: Category;
  price: number;
  blurb: string;
  description: string;
  details: string[];
  fit: string;
  colours: Colourway[];
  badge?: string;
  /** Lower comes first in the "Featured" sort. */
  rank: number;
};

export const categories: { id: Category; label: string; singular: string; note: string }[] = [
  { id: "polos", label: "Polos", singular: "Polo", note: "Collared, easy, office-to-evening." },
  { id: "tees", label: "T-shirts", singular: "T-shirt", note: "Textured knits that do the talking." },
  { id: "henleys", label: "Henleys", singular: "Henley", note: "Three buttons. Five colours." },
  { id: "sweatshirts", label: "Sweatshirts", singular: "Sweatshirt", note: "Layered crews for cool evenings." },
];

const img = (name: string) => `/media/products/${name}.webp`;

export const products: Product[] = [
  {
    slug: "jacquard-dash-tee",
    name: "Jacquard Dash Tee",
    category: "tees",
    price: 35000,
    badge: "Bestseller",
    rank: 1,
    blurb: "A crew-neck tee with a woven dash texture that catches the light.",
    description:
      "Our most-worn tee. The tonal dash pattern is woven into the fabric, so it reads plain from across the room and textured up close. A ribbed crew neck with striped tape inside keeps the neckline neat after many washes.",
    details: [
      "Woven tonal dash texture",
      "Ribbed crew neck with contrast neck tape",
      "Short sleeves, straight hem",
      "Smooth, light hand-feel for Lagos heat",
    ],
    fit: "Regular fit. True to size. Size up for a relaxed drape.",
    colours: [
      {
        name: "Taupe",
        hex: "#a69a88",
        images: [
          img("jacquard-tee-taupe"),
          img("jacquard-tee-taupe-lifestyle"),
          img("jacquard-tee-taupe-hanger"),
          img("jacquard-tee-taupe-detail"),
        ],
      },
      {
        name: "Charcoal",
        hex: "#4b4f54",
        images: [img("jacquard-tee-charcoal"), img("jacquard-tee-charcoal-hanger"), img("jacquard-tee-duo")],
      },
    ],
  },
  {
    slug: "textured-snap-polo",
    name: "Textured Snap Polo",
    category: "polos",
    price: 35000,
    badge: "New",
    rank: 2,
    blurb: "A fluid stretch polo with a fine horizontal texture and snap placket.",
    description:
      "A polo that behaves like a shirt. The fine horizontal texture gives it depth, the stretch fabric moves with you, and the snap buttons close cleanly with no fuss. Side vents at the hem let it sit right whether it is tucked or not.",
    details: [
      "Fine horizontal texture",
      "Three-snap placket",
      "Side vents at the hem",
      "Light stretch fabric",
    ],
    fit: "Regular fit with room through the body.",
    colours: [
      {
        name: "Sand",
        hex: "#d8d0bd",
        images: [img("textured-polo-sand"), img("textured-polo-sand-hanger"), img("textured-polo-duo")],
      },
      {
        name: "Mauve",
        hex: "#b48f86",
        images: [
          img("textured-polo-mauve"),
          img("textured-polo-mauve-hanger"),
          img("textured-polo-mauve-detail"),
          img("textured-polo-duo"),
        ],
      },
    ],
  },
  {
    slug: "everyday-henley",
    name: "Everyday Henley",
    category: "henleys",
    price: 35000,
    rank: 3,
    blurb: "A long-sleeve, three-button henley in five easy colours.",
    description:
      "The henley you reach for without thinking. Soft jersey, a three-button placket and a clean round neck. It works alone with trousers or layered under an open shirt, and with five colours there is one for every day of the work week.",
    details: [
      "Three-button placket",
      "Soft, smooth jersey",
      "Long sleeves with neat cuffs",
      "Curved hem",
    ],
    fit: "Regular fit. Sleeves run slightly long.",
    colours: [
      { name: "Mocha", hex: "#6d5a45", images: [img("henley-mocha")] },
      { name: "Black", hex: "#1b1b1c", images: [img("henley-black")] },
      { name: "Navy", hex: "#2c3550", images: [img("henley-navy")] },
      { name: "Cream", hex: "#ece7d3", images: [img("henley-cream")] },
      { name: "Charcoal", hex: "#5d6266", images: [img("henley-charcoal")] },
    ],
  },
  {
    slug: "layered-crew-sweatshirt",
    name: "Layered Crew Sweatshirt",
    category: "sweatshirts",
    price: 35000,
    rank: 4,
    blurb: "A smooth crew sweatshirt with a contrast layer at the neck and hem.",
    description:
      "A sweatshirt built to look like two pieces. A thin contrast layer shows at the neck and hem, so it reads like a tee under a sweater without the extra bulk. The smooth face makes it smart enough for dinner.",
    details: [
      "Contrast layer at neck and hem",
      "Smooth, brushed-feel face",
      "Ribbed crew neck",
      "Long sleeves",
    ],
    fit: "Regular fit. Sits at the hip.",
    colours: [
      { name: "Black", hex: "#1c1c1d", images: [img("layered-crew-black")] },
      { name: "Khaki", hex: "#a08867", images: [img("layered-crew-khaki")] },
      { name: "Stone", hex: "#dcdad0", images: [img("layered-crew-stone")] },
      { name: "Ivory", hex: "#f1efe6", images: [img("layered-crew-ivory")] },
    ],
  },
  {
    slug: "waffle-snap-polo",
    name: "Waffle Snap Polo",
    category: "polos",
    price: 35000,
    rank: 5,
    blurb: "A sky-blue polo in a fine waffle knit with a hidden-snap placket.",
    description:
      "A crisp, breathable polo. The micro-waffle knit lets air through, and the matching snaps sit almost flush with the fabric. A pale blue that works with black, navy and cream trousers.",
    details: ["Micro-waffle knit", "Tonal snap placket", "Clean set-in sleeves", "Breathable and quick-drying"],
    fit: "Regular fit.",
    colours: [
      { name: "Sky", hex: "#c9d8e4", images: [img("waffle-polo-sky"), img("waffle-polo-sky-detail")] },
    ],
  },
  {
    slug: "ribbed-crew-tee",
    name: "Ribbed Crew Tee",
    category: "tees",
    price: 35000,
    rank: 6,
    blurb: "A fine horizontal-rib tee with a soft sheen.",
    description:
      "A plain tee with texture. Fine horizontal ribs run across the body and sleeves, and the fabric has a slight sheen that makes a cream tee look dressed-up.",
    details: ["Fine horizontal ribbing", "Bound crew neck", "Short sleeves", "Soft sheen finish"],
    fit: "Slim-regular fit. Size up if you are between sizes.",
    colours: [
      { name: "Cream", hex: "#eeeedd", images: [img("ribbed-tee-cream"), img("ribbed-tee-cream-detail")] },
    ],
  },
  {
    slug: "tipped-placket-polo",
    name: "Tipped Placket Polo",
    category: "polos",
    price: 35000,
    rank: 7,
    blurb: "A smooth sage polo with contrast tipping on the collar, placket and cuffs.",
    description:
      "A smart polo for the days you want to look put-together. A smooth, almost silky jersey with grey tipping along the collar, a framed placket and sleeve cuffs.",
    details: ["Contrast tipping on collar and cuffs", "Framed concealed placket", "Smooth jersey", "Straight hem"],
    fit: "Regular fit.",
    colours: [{ name: "Sage", hex: "#d5dbd2", images: [img("tipped-polo-sage")] }],
  },
  {
    slug: "striped-pique-polo",
    name: "Striped Piqué Polo",
    category: "polos",
    price: 35000,
    rank: 8,
    blurb: "A cream piqué polo with double black pinstripes.",
    description:
      "A weekend polo. Cream piqué with spaced double pinstripes in black and a banded hem for a slightly boxy, retro shape.",
    details: ["Double pinstripes", "Classic piqué knit", "Two-button placket", "Banded hem"],
    fit: "Relaxed, slightly boxy fit.",
    colours: [{ name: "Cream / Black", hex: "#efecd6", images: [img("striped-polo-cream")] }],
  },
  {
    slug: "classic-pique-polo",
    name: "Classic Piqué Polo",
    category: "polos",
    price: 35000,
    rank: 9,
    blurb: "A forest-green piqué polo with tipped sleeves.",
    description:
      "The classic, done well. A firm piqué knit in deep forest green, with fine tipping on the sleeve bands and a two-button placket.",
    details: ["Firm piqué knit", "Two-button placket", "Tipped sleeve bands", "Ribbed collar"],
    fit: "Regular fit. True to size.",
    colours: [{ name: "Forest", hex: "#24603a", images: [img("pique-polo-forest")] }],
  },
  {
    slug: "zip-polo",
    name: "Quarter-Zip Polo",
    category: "polos",
    price: 35000,
    rank: 10,
    blurb: "A navy polo with a metal quarter-zip in place of buttons.",
    description:
      "A modern take on the polo. A short metal zip replaces the buttons, so it can be worn closed and sharp or open and relaxed. A fine piqué face in deep navy.",
    details: ["Metal quarter-zip", "Fine piqué face", "Spread collar", "Straight hem"],
    fit: "Regular fit.",
    colours: [{ name: "Navy", hex: "#2a3352", images: [img("zip-polo-navy")] }],
  },
  {
    slug: "jersey-polo",
    name: "Smooth Jersey Polo",
    category: "polos",
    price: 35000,
    rank: 11,
    blurb: "A black polo in smooth, fluid jersey. Minimal and sharp.",
    description:
      "The polo for evenings. Smooth, fluid black jersey, a short two-button placket and nothing else. Wear it with tailored trousers.",
    details: ["Smooth fluid jersey", "Short two-button placket", "Soft collar", "Clean hem"],
    fit: "Regular fit.",
    colours: [{ name: "Black", hex: "#141414", images: [img("jersey-polo-black")] }],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function categoryLabel(id: Category) {
  return categories.find((c) => c.id === id)?.label ?? id;
}

export function categoryCount(id: Category) {
  return products.filter((p) => p.category === id).length;
}

export function allColourNames() {
  const map = new Map<string, string>();
  for (const p of products) for (const c of p.colours) map.set(c.name, c.hex);
  return [...map.entries()].map(([name, hex]) => ({ name, hex }));
}

export function relatedProducts(slug: string, count = 4) {
  const current = getProduct(slug);
  if (!current) return products.slice(0, count);
  const same = products.filter((p) => p.slug !== slug && p.category === current.category);
  const rest = products.filter((p) => p.slug !== slug && p.category !== current.category);
  return [...same, ...rest].slice(0, count);
}

export const categoryImage: Record<Category, string> = {
  polos: "/media/products/textured-polo-duo.webp",
  tees: "/media/products/jacquard-tee-duo.webp",
  henleys: "/media/products/henley-navy.webp",
  sweatshirts: "/media/products/layered-crew-khaki.webp",
};
