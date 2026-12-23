
"use client";

import { useEffect, useRef, useState, useCallback, useId } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
} from "lucide-react";

import Reveal from "@/components/ui/Reveal";
import Img from "@/components/ui/Img";
import { featuredProducts, formatPrice } from "@/lib/products";

const products = featuredProducts.map((p) => ({
  id: p.slug,
  title: p.name,
  category: p.categoryLabel,
  price: p.price
    ? `${formatPrice(p.price)} / ${p.priceUnit}`
    : null,
  img: Array.isArray(p.images) ? p.images[0] : p.images,
  href: `/products/${p.slug}`,
}));

/* =========================================
   MOLECULAR BACKGROUND
========================================= */

function Molecule({ className = "" }) {
  const gradientId = useId();

  const nodes = [
    [40, 80, 15],
    [110, 40, 22],
    [180, 100, 17],
    [260, 50, 25],
    [340, 110, 18],
    [400, 40, 12],
  ];

  return (
    <svg
      viewBox="0 0 440 180"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradientId}>
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#8db9e5" />
        </radialGradient>
      </defs>

      <g
        stroke="#9fc4e8"
        strokeWidth="3"
        strokeLinecap="round"
      >
        {nodes.slice(0, -1).map((node, i) => (
          <line
            key={i}
            x1={node[0]}
            y1={node[1]}
            x2={nodes[i + 1][0]}
            y2={nodes[i + 1][1]}
          />
        ))}
      </g>

      {nodes.map(([x, y, r], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill={`url(#${gradientId})`}
        />
      ))}
    </svg>
  );
}

/* =========================================
   PRODUCT CARD
========================================= */

function ProductCard({ product }) {
  return (
    <Link
      href={product.href}
      draggable={false}
      className="group relative flex h-fit w-full flex-col overflow-hidden rounded-[24px] border border-[#dce6f2] bg-white transition-all duration-500 hover:border-[#0040a1]/30 hover:shadow-[0_16px_35px_-18px_rgba(0,64,161,0.25)]"
    >
      {/* Product Image */}

      <div className="relative overflow-hidden bg-white">

        {/* Category Badge */}

        <div className="absolute right-3 bottom-3 z-10 sm:right-7 sm:bottom-7">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0040a1]/10 bg-[#ffcc2e]/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#fff]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ffcc2e]" />
            Premium Grade
          </span>
        </div>

        <div className="relative aspect-square w-full overflow-hidden p-5 sm:p-5">
          <Img
            src={product.img}
            alt={product.title}
            draggable={false}
            className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        {/* Decorative line */}

        <div className="absolute bottom-0 left-5 right-5 h-px bg-gradient-to-r from-transparent via-[#dce6f2] to-transparent" />
      </div>

      {/* Product Information */}

      <div className="flex flex-1 flex-col px-4 pb-4 pt-4 sm:px-5 sm:pb-5">

        <div className="mb-2 flex items-center gap-2">
          <Atom
            size={15}
            strokeWidth={1.7}
            className="shrink-0 text-[#0040a1]"
          />

          <span className="line-clamp-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#71849c]">
            {product.category}
          </span>
        </div>

        <h3 className="outfit  line-clamp-2 text-[18px] font-medium leading-[1.3] text-[#152b47] transition-colors duration-300 group-hover:text-[#0040a1] sm:text-[19px]">
          {product.title}
        </h3>

        {product.price && (
          <p className="mt-2 text-[13px] font-medium text-[#52667d]">
            {product.price}
          </p>
        )}

        {/* Bottom CTA */}

        <div className="mt-0 pt-2">
          <div className="flex items-center justify-between border-t border-[#edf1f6] pt-2">

            <span className="text-[13px] font-semibold text-[#0040a1]">
              View Product
            </span>

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#edf5fd] text-[#0040a1] transition-all duration-300 group-hover:bg-[#0040a1] group-hover:text-white">
              <ArrowUpRight
                size={19}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>

          </div>
        </div>

      </div>
    </Link>
  );
}

/* =========================================
   MAIN SECTION
========================================= */

export default function FeaturedProduct() {
  const sliderRef = useRef(null);
  const dragStart = useRef(null);
  const wasDrag = useRef(false);

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visibleCards, setVisibleCards] = useState(3);

  const total = products.length;
  const maxIndex = Math.max(0, total - visibleCards);

  /* Responsive cards */

  useEffect(() => {
    const updateVisibleCards = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCards(3);
      } else if (window.innerWidth >= 640) {
        setVisibleCards(2);
      } else {
        setVisibleCards(1);
      }
    };

    updateVisibleCards();

    window.addEventListener("resize", updateVisibleCards);

    return () => {
      window.removeEventListener("resize", updateVisibleCards);
    };
  }, []);

  /* Scroll to selected card */

  const scrollToCard = useCallback(
    (index) => {
      const slider = sliderRef.current;

      if (!slider || !slider.children.length) return;

      const nextIndex = Math.max(
        0,
        Math.min(index, maxIndex)
      );

      const card = slider.children[nextIndex];

      if (!card) return;

      slider.scrollTo({
        left: card.offsetLeft - slider.children[0].offsetLeft,
        behavior: "smooth",
      });

      setActive(nextIndex);
    },
    [maxIndex]
  );

  /* Previous / Next */

  const nextSlide = useCallback(() => {
    scrollToCard(active >= maxIndex ? 0 : active + 1);
  }, [active, maxIndex, scrollToCard]);

  const prevSlide = () => {
    scrollToCard(active <= 0 ? maxIndex : active - 1);
  };

  /* Update active index on manual scrolling */

  const handleScroll = () => {
    const slider = sliderRef.current;

    if (!slider || slider.children.length < 2) return;

    const step =
      slider.children[1].offsetLeft -
      slider.children[0].offsetLeft;

    if (!step) return;

    const index = Math.round(slider.scrollLeft / step);

    setActive(Math.max(0, Math.min(index, maxIndex)));
  };

  /* Autoplay */

  useEffect(() => {
    if (paused || maxIndex === 0) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const timer = setTimeout(() => {
      nextSlide();
    }, 4500);

    return () => clearTimeout(timer);
  }, [active, paused, nextSlide, maxIndex]);

  /* Desktop drag support */

  const handlePointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    dragStart.current = e.clientX;
    wasDrag.current = false;
    setPaused(true);
  };

  const handlePointerUp = (e) => {
    if (dragStart.current === null) return;

    const distance = e.clientX - dragStart.current;

    dragStart.current = null;

    if (Math.abs(distance) > 10) {
      wasDrag.current = true;
    }

    if (distance < -60) {
      nextSlide();
    } else if (distance > 60) {
      prevSlide();
    }
  };

  if (!total) return null;

  return (
    <section
      id="categories"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#f7fbff] via-[#edf5fc] to-[#ffffff] py-7 sm:py-12"
    >

      {/* Background Decorations */}

      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#d9eafa]/70 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#c8e1f7]/40 blur-[100px]" />

      <Molecule className="pointer-events-none absolute -right-10 top-0 hidden w-[420px] opacity-25 lg:block" />

      <Molecule className="pointer-events-none absolute -bottom-10 -left-20 hidden w-[340px] rotate-12 opacity-20 lg:block" />

      {/* Main Container */}

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-[5%] lg:px-[4%]">

        <div className="grid items-center gap-8 lg:grid-cols-[minmax(240px,0.9fr)_minmax(0,3fr)] lg:gap-10 xl:gap-14">

          {/* =================================
              LEFT CONTENT
          ================================= */}

          <Reveal direction="left">

            <div className="relative">

              {/* Section Badge */}

              <div className="inline-flex items-center gap-2 rounded-full border border-[#0040a1]/10 bg-white/80 px-3.5 py-2">

                <FlaskConical
                  size={15}
                  strokeWidth={1.8}
                  className="text-[#0040a1]"
                />

                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0040a1] sm:text-[11px]">
                  Featured Products
                </span>

              </div>

              {/* Heading */}

              <h2 className="outfit mt-5 text-[34px] font-medium leading-[1.12] tracking-[-0.035em] text-[#152b47] sm:text-[44px] lg:text-[clamp(30px,2.65vw,46px)]">

                Premium Titanium Dioxide Grades

                <span className="mt-1 block font-semibold italic text-[#0040a1]">
                  for Every Need.
                </span>

              </h2>

              {/* Accent Line */}

              <div className="mt-5 flex items-center gap-1.5">
                <span className="h-[3px] w-12 rounded-full bg-[#FFCC2E]" />
                <span className="h-[3px] w-3 rounded-full bg-[#0040a1]" />
              </div>

              {/* Description */}

              <p className="mt-5 max-w-[500px] text-[14px] leading-[1.85] text-[#52667d] sm:text-[15px]">

                Explore premium rutile and anatase TiO₂ grades
                from Kronos, Tronox, Venator, DuPont and more,
                for paints, plastics, inks and masterbatch
                applications.

              </p>

              {/* CTA Button */}

              <Link
                href="/products?category=titanium-dioxide"
                className="group mt-7 inline-flex items-center gap-5 rounded-full bg-[#0040a1] py-1.5 pl-5 pr-1.5 text-[13px] font-medium text-white shadow-[0_12px_25px_-10px_rgba(0,64,161,0.5)] transition-all duration-300 hover:bg-[#003480] sm:text-[14px]"
              >

                View All Products

                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFCC2E] text-[#0040a1] transition-transform duration-300 group-hover:rotate-[-15deg]">

                  <ArrowUpRight
                    size={19}
                    strokeWidth={2}
                  />

                </span>

              </Link>

            </div>

          </Reveal>

          {/* =================================
              RIGHT PRODUCT SLIDER
          ================================= */}

          <Reveal
            direction="right"
            duration={0.8}
            className="min-w-0"
          >

            <div
              className="min-w-0"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => {
                setPaused(false);
                dragStart.current = null;
              }}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setPaused(false);
                }
              }}
            >

              {/* Slider Header */}

              <div className="mb-4 flex items-center justify-between sm:mb-5">

                <div className="flex items-center gap-2.5">

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0040a1]/10 text-[#0040a1]">
                    <Atom size={17} strokeWidth={1.7} />
                  </span>

                  <span className="outfit text-[16px] font-medium text-[#152b47] sm:text-[18px]">
                    Explore Our Products
                  </span>

                </div>

                {/* Navigation Buttons */}

                {maxIndex > 0 && (
                  <div className="flex items-center gap-2">

                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous product"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0040a1]/15 bg-white text-[#0040a1] transition-all duration-300 hover:border-[#0040a1] hover:bg-[#0040a1] hover:text-white sm:h-11 sm:w-11"
                    >
                      <ChevronLeft size={20} strokeWidth={1.8} />
                    </button>

                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next product"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0040a1] text-white transition-all duration-300 hover:bg-[#FFCC2E] hover:text-[#0040a1] sm:h-11 sm:w-11"
                    >
                      <ChevronRight size={20} strokeWidth={1.8} />
                    </button>

                  </div>
                )}

              </div>

              {/* Slider Track */}

              <div
                ref={sliderRef}
                onScroll={handleScroll}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={() => {
                  dragStart.current = null;
                  setPaused(false);
                }}
                onTouchStart={() => setPaused(true)}
                onTouchEnd={() => setPaused(false)}
                onTouchCancel={() => setPaused(false)}
                onDragStart={(e) => e.preventDefault()}
                onClickCapture={(e) => {
                  if (wasDrag.current) {
                    e.preventDefault();
                    e.stopPropagation();
                    wasDrag.current = false;
                  }
                }}
                className="relative flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-smooth pb-4 pt-1 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:cursor-grab lg:active:cursor-grabbing"
                style={{
                  WebkitOverflowScrolling: "touch",
                  overscrollBehaviorX: "contain",
                }}
              >

                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex w-full min-w-0 shrink-0 snap-start sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-32px)/3)]"
                  >
                    <ProductCard product={product} />
                  </div>
                ))}

              </div>

              {/* =================================
                  SLIDER PAGINATION
              ================================= */}

              {maxIndex > 0 && (
                <div className="mt-3 flex items-center gap-4 sm:mt-5">

                  {/* Current Number */}

                  <span className="min-w-[25px] text-[13px] font-semibold tabular-nums text-[#0040a1]">
                    {String(active + 1).padStart(2, "0")}
                  </span>

                  {/* Progress Bar */}

                  <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[#d6e4f2]">

                    <div
                      className="absolute left-0 top-0 h-full rounded-full bg-[#0040a1] transition-all duration-500 ease-out"
                      style={{
                        width: `${
                          ((active + 1) / (maxIndex + 1)) * 100
                        }%`,
                      }}
                    />

                  </div>

                  {/* Total Number */}

                  <span className="min-w-[25px] text-right text-[13px] font-medium tabular-nums text-[#71849c]">
                    {String(maxIndex + 1).padStart(2, "0")}
                  </span>

                  {/* Dots */}

                  <div className="hidden items-center gap-1.5 xl:flex">

                    {Array.from({
                      length: maxIndex + 1,
                    }).map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => scrollToCard(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        aria-current={index === active}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          index === active
                            ? "w-6 bg-[#0040a1]"
                            : "w-2 bg-[#bdcfe3] hover:bg-[#0040a1]/50"
                        }`}
                      />
                    ))}

                  </div>

                </div>
              )}

            </div>

          </Reveal>

        </div>

      </div>

    </section>
  );
}
