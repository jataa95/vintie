"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowIcon, PauseIcon, PlayIcon } from "./icons";
import { StoreStatus } from "./store-status";

const clips = [
  {
    src: "/media/video/look-white.mp4",
    poster: "/media/video/look-white-poster.webp",
    n: "01",
    title: "Cream tee, wide-leg trousers",
    alt: "A man in a cream tee and black wide-leg trousers walks past a plant",
  },
  {
    src: "/media/video/sweat-detail.mp4",
    poster: "/media/video/sweat-detail-poster.webp",
    n: "02",
    title: "Layered Crew Sweatshirt, khaki",
    href: "/shop/layered-crew-sweatshirt?colour=Khaki",
    alt: "The khaki Layered Crew Sweatshirt on a chrome mannequin in the Vintie store",
  },
  {
    src: "/media/video/look-stripe.mp4",
    poster: "/media/video/look-stripe-poster.webp",
    n: "03",
    title: "Stripes for the weekend",
    alt: "A man in a striped tee stands by a wooden door",
  },
];

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/**
 * Full-screen video hero. Desktop: the three portrait clips side by side, the hovered one widens.
 * Mobile: one clip at a time, story-style, stepping to the next when it ends.
 */
export function HeroReel() {
  const section = useRef<HTMLElement>(null);
  const wideVideos = useRef<(HTMLVideoElement | null)[]>([]);
  const narrowVideo = useRef<HTMLVideoElement>(null);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const reduced = useReducedMotion();
  const playing = !paused && !reduced && inView;

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    function sync() {
      for (const v of wideVideos.current) {
        if (!v) continue;
        if (playing && wide.matches) v.play().catch(() => {});
        else v.pause();
      }
      const m = narrowVideo.current;
      if (m) {
        if (playing && !wide.matches) m.play().catch(() => {});
        else m.pause();
      }
    }
    sync();
    wide.addEventListener("change", sync);
    return () => wide.removeEventListener("change", sync);
  }, [playing, active]);

  function step(dir: 1 | -1) {
    setActive((a) => (a + dir + clips.length) % clips.length);
  }

  const clip = clips[active];

  return (
    <section ref={section} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-black text-white" aria-label="Vintie in motion">
      {/* Desktop triptych */}
      <div className="group/reel absolute inset-0 hidden md:flex">
        {clips.map((c, i) => (
          <div
            key={c.src}
            className="relative grow basis-0 overflow-hidden border-r border-white/10 transition-[flex-grow] duration-700 ease-[var(--ease-out-soft)] last:border-r-0 hover:grow-[1.55]"
          >
            <video
              ref={(el) => {
                wideVideos.current[i] = el;
              }}
              className="absolute inset-0 size-full object-cover"
              poster={c.poster}
              muted
              loop
              playsInline
              preload="none"
              aria-label={c.alt}
            >
              <source src={c.src} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover/reel:bg-black/40 hover:bg-black/0!" />
            <div className="absolute inset-x-5 top-24 flex items-start justify-between gap-4">
              <span className="label text-white/80">Look {c.n}</span>
              {c.href ? (
                <Link href={c.href} className="label max-w-[14rem] text-right text-white/80 underline-offset-4 hover:text-white hover:underline">
                  {c.title} →
                </Link>
              ) : (
                <span className="label max-w-[14rem] text-right text-white/60">{c.title}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Mobile: one clip at a time */}
      <div className="absolute inset-0 md:hidden">
        <video
          ref={narrowVideo}
          src={clip.src}
          className="absolute inset-0 size-full object-cover"
          poster={clip.poster}
          muted
          playsInline
          preload="none"
          aria-label={clip.alt}
          onEnded={() => step(1)}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            const bar = bars.current[active];
            if (bar && v.duration) bar.style.transform = `scaleX(${v.currentTime / v.duration})`;
          }}
        />
        <button type="button" className="absolute inset-y-0 left-0 w-1/3" style={{ bottom: "45%" }} onClick={() => step(-1)} aria-label="Previous clip" />
        <button type="button" className="absolute inset-y-0 right-0 w-1/3" style={{ bottom: "45%" }} onClick={() => step(1)} aria-label="Next clip" />
        <div className="pointer-events-none absolute inset-x-4 top-[4.75rem]">
          <div className="flex gap-1.5">
            {clips.map((c, i) => (
              <span key={c.src} className="h-0.5 flex-1 overflow-hidden bg-white/25">
                <span
                  ref={(el) => {
                    bars.current[i] = el;
                  }}
                  className="block h-full origin-left bg-white"
                  style={{ transform: i < active ? "scaleX(1)" : i > active ? "scaleX(0)" : reduced ? "scaleX(1)" : undefined }}
                />
              </span>
            ))}
          </div>
          <p className="label mt-3 flex justify-between text-white/80">
            <span>Look {clip.n}</span>
            <span>{clip.title}</span>
          </p>
        </div>
      </div>

      {/* Legibility */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

      {/* Copy */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <p className="label flex animate-rise items-center gap-3 text-white/80">
            <span className="h-px w-8 bg-red" /> Menswear · Yaba, Lagos
          </p>
          <h1 className="display mt-5 animate-rise text-[10.4vw] [animation-delay:80ms] md:text-[6.4vw] 2xl:text-[6.4rem]">
            Dress quiet<span className="text-red">.</span>
            <br />
            <span className="outline-text">Get noticed.</span>
          </h1>
          <div className="mt-6 flex animate-rise flex-col gap-6 [animation-delay:160ms] md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-white/75 sm:text-lg">
              Polos, henleys, tees and sweatshirts in textured fabrics and quiet colours. Cut for Lagos heat.
            </p>
            <div className="pointer-events-auto flex flex-wrap gap-2">
              <Link href="/shop" className="btn btn-red">
                Shop the rail <ArrowIcon />
              </Link>
              <a href="#visit" className="btn btn-glass">
                Visit Yaba
              </a>
            </div>
          </div>

          <div className="label pointer-events-auto mt-8 flex items-center gap-x-6 gap-y-2 border-t border-white/15 py-4 text-white/70 max-sm:flex-wrap">
            <StoreStatus className="text-white" />
            <span className="hidden sm:inline">₦35,000 / piece</span>
            <span className="hidden sm:inline">Sizes M–2XL</span>
            <span className="hidden lg:inline">Nationwide delivery</span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="label ml-auto inline-flex items-center gap-2 hover:text-white"
              aria-label={playing ? "Pause video" : "Play video"}
              disabled={reduced}
            >
              {playing ? <PauseIcon className="size-3.5" /> : <PlayIcon className="size-3.5" />}
              <span className="hidden sm:inline">{playing ? "Pause" : "Play"}</span>
            </button>
            <a href="#rail" className="hidden items-center gap-2 hover:text-white md:inline-flex">
              Scroll <span aria-hidden>↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
