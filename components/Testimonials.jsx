"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, MapPin, Package, Quote, Star } from "lucide-react";

/* Real customer reviews (name, city, rating, date, product). */
const reviews = [
  { name: "Khushbu", location: "New Delhi, Delhi", rating: 5, date: "23 Sep 2026", product: "Titanium Dioxide" },
  { name: "Pramod Patil", location: "Thane, Maharashtra", rating: 5, date: "08 Sep 2026", product: "Carbon Black Powder" },
  { name: "Chunchun", location: "Mokama, Bihar", rating: 5, date: "04 Aug 2026", product: "Gold Bronze Powder" },
  { name: "Jignesh Shah", location: "Hyderabad, Telangana", rating: 5, date: "20 Jul 2026", product: "Carbon Black Powder" },
  { name: "Manoj Sathyan", location: "Thiruvananthapuram, Kerala", rating: 5, date: "10 Jul 2026", product: "Carbon Black Powder" },
  { name: "Naveen", location: "Delhi, Delhi", rating: 4, date: "09 Jul 2026", product: "Gold Powder A3 Mepco" },
  { name: "Kashyap Sudani", location: "Jamnagar, Gujarat", rating: 5, date: "24 Jun 2026", product: "Phillips Carbon Black N660" },
  { name: "Ningthoujam Soniyananda Devi", location: "Imphal, Manipur", rating: 5, date: "02 Jun 2026", product: "Fluorescent Pigments" },
  { name: "Dhruv Patel", location: "Surat, Gujarat", rating: 5, date: "22 May 2026", product: "Titanium Dioxide" },
  { name: "Subhan Khan", location: "Moradabad, Uttar Pradesh", rating: 5, date: "22 Mar 2026", product: "Green Chrome Oxide Powder" },
  { name: "Kasper Construction Chemicals", location: "Kochi, Kerala", rating: 5, date: "07 Feb 2026", product: "Titanium Dioxide" },
  { name: "Ravinder Ronjhwal", location: "Delhi, Delhi", rating: 3, date: "10 Feb 2026", product: "Cabot Monarch 1300 Carbon Black" },
  { name: "Sudhindra", location: "Dharwad, Karnataka", rating: 4, date: "27 Dec 2025", product: "Chrome Oxide Green" },
  { name: "Atisha Kumar Hajare", location: "Sadalgi, Karnataka", rating: 5, date: "24 Dec 2025", product: "Titanium Dioxide" },
];

const average = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;

function Stars({ value, className = "h-4 w-4" }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={`${className} ${i < Math.round(value) ? "fill-[#f5b82e] text-[#f5b82e]" : "text-[#cfe0f3]"}`}
        />
      ))}
    </span>
  );
}

function ReviewCard({ r }) {
  return (
    <figure className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[#dbe6f5] bg-white shadow-[0_10px_24px_-16px_rgba(30,80,180,0.35)] transition duration-500 hover:-translate-y-1 hover:border-[#d6b65f] hover:shadow-[0_18px_32px_-16px_rgba(30,80,180,0.45)]">
      {/* navy header: avatar, name, city */}
      <figcaption className="relative flex items-center gap-3.5 bg-gradient-to-b from-[#0f3d92] to-[#0a2a63] px-5 py-5">
        <Quote
          aria-hidden="true"
          className="absolute -right-3 -top-3 h-24 w-24 text-white/[0.07]"
          strokeWidth={1.2}
        />
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#d6b65f] font-serif text-[22px] font-semibold text-[#0a2e6e] ring-4 ring-white/15">
          {r.name[0].toUpperCase()}
        </span>
        <span className="relative min-w-0">
          <span className="line-clamp-2 block font-serif text-[18px] font-semibold leading-[1.2] text-white">
            {r.name}
          </span>
          <span className="mt-1 flex items-center gap-1 text-[12.5px] text-white/75">
            <MapPin className="h-3 w-3 shrink-0 text-[#e6c778]" />
            <span className="truncate">{r.location}</span>
          </span>
        </span>
      </figcaption>

      <div className="h-[3px] bg-gradient-to-r from-[#d6b65f] via-[#e6c778] to-[#d6b65f]" />

      {/* body */}
      <div className="flex flex-1 flex-col justify-between gap-5 p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#52667d]">
            Purchased
          </p>
          <p className="mt-1.5 flex items-start gap-2 font-serif text-[19px] font-semibold leading-[1.25] text-[#0f2a5c]">
            <Package className="mt-[3px] h-[18px] w-[18px] shrink-0 text-[#c8921f]" />
            {r.product}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#e6eef9] pt-4">
          <Stars value={r.rating} className="h-[18px] w-[18px]" />
          <span className="rounded-full bg-[#eef6fd] px-3 py-1 text-[12px] font-medium text-[#1b3f8b]">
            {r.date}
          </span>
        </div>
      </div>
    </figure>
  );
}

export default function Testimonials() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const total = reviews.length;

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestD = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const d = Math.abs(child.offsetLeft + child.offsetWidth / 2 - center);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    setActive((a) => (a === best ? a : best));
  };

  const scrollToCard = (i) => {
    const el = trackRef.current;
    const child = el?.children[Math.max(0, Math.min(total - 1, i))];
    if (!el || !child) return;
    el.scrollTo({ left: child.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  useEffect(() => {
    window.addEventListener("resize", onScroll);
    return () => window.removeEventListener("resize", onScroll);
  }, []);

  return (
    <section id="testimonials" className="relative isolate overflow-x-clip bg-white">
      <div className="relative mx-auto max-w-[1760px] px-4 py-12 sm:px-[5%] sm:py-16 lg:px-[5.5%] lg:py-20">
        {/* ---------- heading ---------- */}
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-[760px] text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#b3c8e6] bg-[#e1ebfa] px-3.5 py-1.5 text-[12px] font-medium text-[#1b3f8b] shadow-sm sm:px-4 sm:py-2 sm:text-[13px]">
              <Quote className="h-4 w-4 text-[#c8921f]" />
              Testiomonials
            </span>

            <h2 className="mt-4 text-balance font-serif text-[26px] font-semibold leading-[1.18] tracking-tight text-[#0f2a5c] sm:mt-6 sm:text-[40px] sm:leading-[1.1] lg:text-[clamp(34px,3.2vw,52px)]">
              What Our Customers
              <em className="block font-medium italic text-[#c8921f]">Say About Us</em>
            </h2>

            {/* rating summary, computed from the reviews below */}
            <div className="mt-4 inline-flex items-center gap-3 rounded-full border border-[#dbe6f5] bg-white px-4 py-2 shadow-sm">
              <span className="font-serif text-[22px] font-semibold leading-none text-[#0f2a5c]">
                {average.toFixed(1)}
              </span>
              <Stars value={average} className="h-4 w-4" />
              <span className="text-[12.5px] text-[#52667d]">{total} reviews</span>
            </div>
          </motion.div>

          {/* desktop arrows */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              aria-label="Previous review"
              onClick={() => scrollToCard(active - 1)}
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#d3b76e]/70 bg-white text-[#0a2e6e] shadow-[0_10px_24px_-10px_rgba(30,80,180,0.5)] transition hover:scale-105"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              aria-label="Next review"
              onClick={() => scrollToCard(active + 1)}
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#d3b76e]/70 bg-white text-[#0a2e6e] shadow-[0_10px_24px_-10px_rgba(30,80,180,0.5)] transition hover:scale-105"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* ---------- cards: swipe row on phones, 2-up tablet, 3-up desktop ---------- */}
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="-mx-4 -my-4 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-smooth px-4 py-10 [-ms-overflow-style:none] [scrollbar-width:none] sm:-mx-[5%] sm:px-[5%] lg:-mx-0 lg:gap-6 lg:px-0 [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: "touch", overscrollBehaviorX: "contain" }}
        >
          {reviews.map((r, i) => (
            <motion.div
              key={`${r.name}-${r.date}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              className="w-[84vw] max-w-[380px] shrink-0 snap-start sm:w-[46%] sm:max-w-none lg:w-[calc((100%-3rem)/3)]"
            >
              <ReviewCard r={r} />
            </motion.div>
          ))}
        </div>

        {/* counter: 14 dots is too many, so show a compact counter instead */}
        <p className="text-center text-[12px] font-semibold tracking-[0.18em] text-[#0a2e6e]/70">
          {String(active + 1).padStart(2, "0")} <span className="text-[#0a2e6e]/30">/</span>{" "}
          {String(total).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}