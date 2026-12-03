"use client";

/**
 * Serves our pre-optimised WebP files straight from the CDN instead of
 * Vercel's Image Optimization API (which has a usage quota and returns
 * errors once it is exceeded).
 *
 * Every photo in /media/products has a full file (1200px wide) and a
 * "-sm" copy (600px wide). Small slots get the small copy.
 */
export default function vintieImageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("/media/products/") && src.endsWith(".webp") && width <= 640) {
    return src.replace(/\.webp$/, "-sm.webp");
  }
  // The width param keeps each srcset entry unique; the CDN ignores it.
  return `${src}?w=${width}`;
}
