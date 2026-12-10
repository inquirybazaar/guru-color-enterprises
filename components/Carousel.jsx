"use client";

import { useRef, useState, useEffect, useCallback } from "react";

// One entry per brand (no duplicates). Put all files in /public/images/partners/
const BRANDS = [
  { name: "Kronos", logo: "/images/partners/1.webp" },
  { name: "Ti-Pure", logo: "/images/partners/2.webp" },
  { name: "Tronox", logo: "/images/partners/3.webp" },
  { name: "Jinhai", logo: "/images/partners/4.webp" },
  { name: "Shandong Dawn", logo: "/images/partners/5.webp" },
  { name: "KMML KEMOX", logo: "/images/partners/6.webp" },
  { name: "Doguide", logo: "/images/partners/7.webp" },
  { name: "Venator", logo: "/images/partners/8.webp" },
  { name: "Tikon", logo: "/images/partners/9.webp" },
  { name: "Tiho", logo: "/images/partners/logo1-3.webp" },
  { name: "Cosmo", logo: "/images/partners/logo7.webp" },
  { name: "LB Group", logo: "/images/partners/logo8.webp" },
  { name: "Inter-China", logo: "/images/partners/logo10.webp" },
  { name: "Opatti", logo: "/images/partners/logo14.webp" },
  { name: "CHTi", logo: "/images/partners/logo16.webp" },
];

const SPEED = 40; // px per second
const RESUME_DELAY = 1500; // ms to wait after manual interaction

const initials = (name) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function BrandCard({ name, logo }) {
  const [failed, setFailed] = useState(false);
  const showImage = logo && !failed;

  return (
    <div className="mirror-card group relative w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-2.5 pb-3 flex flex-col items-center gap-1.5 shadow-md shadow-slate-900/10 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/15">
      {/* mirror shine sweep (colourless) */}
      <span
        aria-hidden="true"
        className="mirror-sweep pointer-events-none absolute left-0 top-0 z-10 h-full w-1/3 bg-gradient-to-r from-transparent via-slate-300/40 to-transparent"
      />

      <div className="relative h-20 sm:h-28 w-full flex items-center justify-center">
        {showImage ? (
          <img
            src={logo}
            alt={`${name} logo`}
            loading="lazy"
            draggable={false}
            onError={() => setFailed(true)}
            className="max-h-full max-w-full object-contain mix-blend-multiply"
          />
        ) : (
          <div className="h-20 w-20 rounded-full text-lg bg-slate-100 text-slate-600 font-semibold tracking-wide flex items-center justify-center ring-4 ring-slate-200/80">
            {initials(name)}
          </div>
        )}
      </div>
      <span className="relative text-sm font-semibold text-slate-800 text-center leading-tight">
        {name}
      </span>
    </div>
  );
}

export default function Carousel({ brands = BRANDS }) {
  const trackRef = useRef(null);
  const posRef = useRef(0);
  const pausedRef = useRef(false);
  const resumeTimer = useRef(null);
  const [hovered, setHovered] = useState(false);

  // Three copies so we can loop seamlessly in both directions.
  const copies = [0, 1, 2];

  const setWidth = () => {
    const el = trackRef.current;
    return el ? el.scrollWidth / 3 : 0;
  };

  // Keep scroll position inside the middle copy.
  const wrap = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const w = setWidth();
    if (!w) return;
    if (el.scrollLeft >= w * 2) el.scrollLeft -= w;
    else if (el.scrollLeft < 1) el.scrollLeft += w;
    posRef.current = el.scrollLeft;
  }, []);

  const pause = useCallback((resumeAfter = RESUME_DELAY) => {
    pausedRef.current = true;
    clearTimeout(resumeTimer.current);
    if (resumeAfter != null) {
      resumeTimer.current = setTimeout(() => {
        const el = trackRef.current;
        if (el) posRef.current = el.scrollLeft;
        pausedRef.current = false;
      }, resumeAfter);
    }
  }, []);

  // Start in the middle copy, then run the auto-scroll loop.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    el.scrollLeft = setWidth();
    posRef.current = el.scrollLeft;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf;
    let last = performance.now();

    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;

      if (!pausedRef.current) {
        posRef.current += SPEED * dt;
        const w = setWidth();
        if (w && posRef.current >= w * 2) posRef.current -= w;
        el.scrollLeft = posRef.current;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resumeTimer.current);
    };
  }, []);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    pause();
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden border-y border-amber-100 bg-white py-8">
      <div className="relative mx-auto max-w-full px-6">
        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-700">
              Trusted partners
            </p>
            <h2 className="mt-0.5 text-xl sm:text-2xl font-bold text-slate-900">
              Brands we supply
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scrollByCard(-1)}
              aria-label="Previous brands"
              className="h-9 w-9 rounded-full bg-[#f7c405] text-white shadow-sm hover:bg-amber-600 hover:-translate-y-0.5 transition"
            >
              &#8592;
            </button>
            <button
              onClick={() => scrollByCard(1)}
              aria-label="Next brands"
              className="h-9 w-9 rounded-full bg-[#f7c405] text-white shadow-sm hover:bg-amber-600 hover:-translate-y-0.5 transition"
            >
              &#8594;
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={wrap}
          onMouseEnter={() => {
            setHovered(true);
            pause(null); // stay paused while hovering
          }}
          onMouseLeave={() => {
            setHovered(false);
            pause(300);
          }}
          onTouchStart={() => pause(null)}
          onTouchEnd={() => pause()}
          onWheel={() => pause()}
          onFocus={() => pause(null)}
          onBlur={() => pause(300)}
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, #000 4%, #000 96%, transparent)",
            maskImage:
              "linear-gradient(to right, transparent, #000 4%, #000 96%, transparent)",
          }}
          className={`flex gap-4 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            hovered ? "cursor-grab" : ""
          }`}
        >
          {copies.map((c) =>
            brands.map((b) => (
              <div
                key={`${c}-${b.name}`}
                aria-hidden={c !== 1}
                // mobile: 2 cards, tablet: 4 cards, desktop (lg+): 6 cards per view
                className="shrink-0 w-[calc((100%-1rem)/2)] sm:w-[calc((100%-3rem)/4)] lg:w-[calc((100%-5rem)/6)]"
              >
                <BrandCard {...b} />
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}