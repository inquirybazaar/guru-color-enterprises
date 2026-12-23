"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import QuoteModal from "@/components/ui/QuoteModal";

const SLIDES = [
  {
    title: "Your Trusted Titanium Dioxide Supplier in India",
    subtitle: "",
    text: "Rutile and anatase TiO₂ for businesses across India.",
  },
  {
    title: "Leading Source for Premium Rutile & Anatase Titanium Dioxide Grades",
    subtitle: "",
    text: "Rutile and anatase grades for makers of paints, coatings, plastics, inks and paper.",
  },
  // {
  //   title: "Leading Titanium Dioxide Supplier",
  //   subtitle: "Serving Industries Across India",
  //   text: "Over 50 grades from leading brands, packed in 25 kg bags and shipped to every state.",
  // },
];

const SLIDE_DURATION = 6000; // ms
const TYPING_SPEED = 45; // ms per character

function Typewriter({ title, subtitle, active, disabled }) {
  const [count, setCount] = useState(0);
  const total = title.length + subtitle.length;

  useEffect(() => {
    if (!active || disabled) return;
    setCount(0);
    const timer = setInterval(() => {
      setCount((c) => {
        if (c >= total) {
          clearInterval(timer);
          return c;
        }
        return c + 1;
      });
    }, TYPING_SPEED);
    return () => clearInterval(timer);
  }, [total, active, disabled]);

  if (disabled) {
    return (
      <>
        {title}
        <br />
        {subtitle}
      </>
    );
  }

  const renderLine = (text, typed, showCursor) => (
    <span>
      <span>{text.slice(0, typed)}</span>
      {/* Zero-width cursor, so it doesn't shift the text */}
      {showCursor && (
        <span aria-hidden="true" className="relative">
          <span className="absolute bottom-[0.1em] left-0 h-[0.9em] w-[3px] animate-pulse bg-brand-800" />
        </span>
      )}
      <span className="opacity-0">{text.slice(typed)}</span>
    </span>
  );

  const onTitle = count <= title.length;

  return (
    <>
      {renderLine(title, Math.min(count, title.length), onTitle)}
      <br />
      {renderLine(subtitle, Math.max(count - title.length, 0), !onTitle)}
    </>
  );
}

export default function Hero() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const goTo = (i) => setIndex((i + SLIDES.length) % SLIDES.length);

  // Auto-play. The timer restarts after every slide change,
  // and stops on hover, keyboard focus, or while the quote modal is open.
  useEffect(() => {
    if (paused || quoteOpen || reduceMotion) return;
    const timer = setTimeout(
      () => setIndex((i) => (i + 1) % SLIDES.length),
      SLIDE_DURATION
    );
    return () => clearTimeout(timer);
  }, [index, paused, quoteOpen, reduceMotion]);

  return (
    <section
      id="home"
      className="relative flex min-h-[560px] items-center justify-center overflow-hidden pt-[72px] lg:h-[700px] lg:pt-[104px]"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
      >
        <source src="/Titanium_Dioxide_Complete_Video.mp4" type="video/mp4" />
      </video>

      {/* Soft centered overlay so the text stays readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(234,245,255,.92) 0%, rgba(234,245,255,.75) 40%, rgba(234,245,255,.25) 80%, rgba(234,245,255,0) 100%)",
        }}
      />

      {/* Copy */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[6%] py-12 lg:px-[5.5%]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto flex max-w-[940px] flex-col items-center text-center"
        >
          {/* Slider */}
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Highlights"
            className="w-full"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            {/* All slides share one grid cell, so the height never jumps */}
            <motion.div
              className="grid"
              style={{ touchAction: "pan-y" }}
              onPanEnd={(_, info) => {
                if (info.offset.x < -50) goTo(index + 1);
                if (info.offset.x > 50) goTo(index - 1);
              }}
            >
              {SLIDES.map((slide, i) => {
                const active = i === index;
                const Heading = i === 0 ? "h1" : "h2"; // only one h1 for SEO

                return (
                  <motion.div
                    key={slide.title}
                    aria-hidden={!active}
                    initial={false}
                    animate={{
                      opacity: active ? 1 : 0,
                      x: active || reduceMotion ? 0 : 40,
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className={`col-start-1 row-start-1 flex flex-col items-center justify-center ${
                      active ? "" : "pointer-events-none"
                    }`}
                  >
                    <Heading className="outfit text-[34px] font-semibold leading-[1.15] text-brand-600 sm:text-[48px] lg:text-[clamp(40px,3.9vw,58px)]">
                      <Typewriter
                        title={slide.title}
                        subtitle={slide.subtitle}
                        active={active}
                        disabled={reduceMotion}
                      />
                    </Heading>
                    <p className="mt-5 max-w-[620px] text-[16px] leading-[1.6] text-black/90 sm:text-[18px]">
                      {slide.text}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Spacing below the slides */}
            <div className="mb-8 mt-6" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/products"
              className="btn-primary text-black border-2  border-black  hover:text-white !rounded-full !px-8 !py-4 !text-[17px] bg-[#ffcc2e]"
            >
              Explore Our Products <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="btn-primary bg-brand-800 !rounded-full !px-8 !py-4 !text-[17px]"
            >
              Get a Quote <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </section>
  );
}