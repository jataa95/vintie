# Vintie — online store

Storefront for **Vintie®** (Accessories | Wears), a menswear store at 3rd Floor, E-Centre (Ozone Cinemas), Sabo, Yaba, Lagos.

Built with Next.js 16 (App Router, Cache Components), React 19 and Tailwind CSS 4. Every page is prerendered as static HTML.

## What's in it

- **Home**: hero, shop-by-style tiles, best-sellers, an interactive henley "colour story", fabric close-ups, a video lookbook, and a store-visit section with a live open/closed status in Lagos time.
- **Shop** (`/shop`): filter by category and colour, plus search and sort, all kept in the URL (`/shop?c=polos&colour=Black`). Hovering a product card shows **quick add** by size.
- **Product pages** (`/shop/[slug]`): gallery per colour, size picker with size guide, add to bag, **Buy now on WhatsApp**, save, share, related and recently viewed items, Product JSON-LD.
- **Bag drawer + Checkout** (`/checkout`): pick-up or delivery, form validation (Nigerian phone numbers), and an order reference (e.g. `VT-7K2QX`). The full order is sent to the store's WhatsApp so staff can confirm stock and the total.
- **Saved items** (`/saved`), **Wholesale enquiries** (`/wholesale`), **Help** (size guide, delivery, FAQs).
- SEO: metadata, Open Graph, `sitemap.xml`, `robots.txt`, ClothingStore JSON-LD.

Bag, saved items and recently viewed are stored in the shopper's browser (localStorage). No backend is needed.

## Editing content

| What | Where |
| --- | --- |
| Products, colours, prices, copy | `src/lib/products.ts` |
| Phone, address, hours, Instagram | `src/lib/site.ts` |
| Product photos | `public/media/products/*.webp` (1200×1600, 3:4) plus a `-sm.webp` copy (600px) |
| Lookbook videos | `public/media/video/*.mp4` + `*-poster.webp` |

Images skip Vercel's Image Optimization API (no quota to run out). `src/lib/image-loader.ts` serves the `-sm` copy to small slots and phones, and the full file elsewhere. Every new photo needs both versions:

```bash
convert photo.jpg -resize 1200x1600^ -gravity center -extent 1200x1600 -strip -quality 78 public/media/products/name.webp
convert public/media/products/name.webp -resize 600x -strip -quality 74 public/media/products/name-sm.webp
```

To add a product, put its photos in `public/media/products/` and add an entry to `products` in `src/lib/products.ts`. The shop, sitemap and search pick it up automatically.

Media comes from the shop's Drive folder "Vintie". Three clips there are over 10 MB (`vintie_ng_a12de…`, `vintie_ng_5f92cc…`, `vintie_ng_abd600…`) and are not included yet. To add one, compress it, for example:

```bash
ffmpeg -i input.mp4 -an -vf scale=720:-2 -c:v libx264 -crf 27 -preset slow -movflags +faststart public/media/video/look-4.mp4
```

Then add it to the `looks` array in `src/app/page.tsx`.

## Develop

```bash
npm install
npm run dev
```

## Deploy

Deploy on Vercel and set `NEXT_PUBLIC_SITE_URL` to the live domain (used in canonical URLs, Open Graph and the sitemap).
