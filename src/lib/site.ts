export const site = {
  name: "Vintie",
  legalName: "Vintie®",
  tagline: "Accessories | Wears",
  description:
    "Vintie is a men's clothing store in Yaba, Lagos. Polos, henleys, tees and sweatshirts in quiet, wearable colours. Sizes M to 2XL. Shop online, order on WhatsApp, or visit the store. Nationwide delivery.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vintie.vercel.app",
  phoneDisplay: "0708 293 6112",
  phoneIntl: "2347082936112",
  instagram: "https://www.instagram.com/vintie_ng/",
  instagramHandle: "@vintie_ng",
  address: {
    line1: "3rd Floor, E-Centre (Ozone Cinemas)",
    line2: "Sabo, Yaba, Lagos",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=E-Centre+Ozone+Cinemas+Sabo+Yaba+Lagos",
  },
  // Lagos is UTC+1 all year (no daylight saving).
  hours: [
    { day: "Sunday", open: 13, close: 20 },
    { day: "Monday", open: 10, close: 20 },
    { day: "Tuesday", open: 10, close: 20 },
    { day: "Wednesday", open: 10, close: 20 },
    { day: "Thursday", open: 10, close: 20 },
    { day: "Friday", open: 10, close: 20 },
    { day: "Saturday", open: 10, close: 20 },
  ],
  sizes: ["M", "L", "XL", "2XL"] as const,
} as const;

export type Size = (typeof site.sizes)[number];

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.phoneIntl}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export function formatHour(h: number) {
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}${suffix}`;
}
