
"use client";

import { useId, useMemo, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  Plus,
  Minus,
  Search,
  X,
  Headset,
  MessageCircle,
  CircleHelp,
} from "lucide-react";

import Reveal from "@/components/ui/Reveal";

/* =========================================
   FAQ DATA
========================================= */

const faqs = [
  {
    q: "Where can I buy titanium dioxide in India?",
    a: "You can buy titanium dioxide from Guruji Colours Enterprises, a trusted supplier based in New Delhi. We supply both rutile and anatase grades and deliver across India.",
  },
  {
    q: "How much is titanium dioxide per kg in India?",
    a: "Titanium dioxide prices vary by grade, quantity and current market conditions. Share your required grade and quantity with us for the latest competitive pricing.",
  },
  {
    q: "Who manufactures titanium dioxide in India?",
    a: "Key manufacturers in India include KMML and Travancore Titanium Products. We supply both Indian-origin and imported grades from leading global producers.",
  },
  {
    q: "What is the minimum order quantity?",
    a: "Minimum order quantity depends on the grade and packaging. We support both trial quantities and bulk industrial orders. Tell us your requirement and we will confirm the MOQ.",
  },
  {
    q: "Do you deliver titanium dioxide outside Delhi?",
    a: "Yes. We deliver titanium dioxide across India. Logistics are arranged according to order size and destination.",
  },
  {
    q: "Can I get the TDS and COA before ordering?",
    a: "Yes. We provide Technical Data Sheets (TDS) and Certificate of Analysis (COA) on request before you place an order.",
  },
];

const pad = (n) => String(n).padStart(2, "0");

/* =========================================
   FAQ ACCORDION ITEM
========================================= */

function FAQItem({ item, index, isOpen, onToggle }) {
  const id = useId();
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={`group relative overflow-hidden rounded-[16px] border transition-all duration-300 sm:rounded-[20px] ${
        isOpen
          ? "border-[#d9c79b] bg-[#fffefa] shadow-[0_8px_25px_-18px_rgba(90,70,25,0.2)]"
          : "border-[#e6e6e0] bg-white hover:border-[#d6c8a7]"
      }`}
    >

      {/* Active Indicator */}

      <div
        className={`absolute bottom-0 left-0 top-0 w-[3px] bg-[#c5a253] transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Question Button */}

      <h3>
        <button
          id={`${id}-button`}
          type="button"
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center gap-3 px-3.5 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#b49a5f] sm:gap-4 sm:px-5 sm:py-5 lg:px-6"
        >

          {/* Question Number */}

          <span
            className={`outfit flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[12px] font-medium tabular-nums transition-colors duration-300 sm:h-11 sm:w-11 sm:text-[14px] ${
              isOpen
                ? "bg-[#eee3c9] text-[#80652d]"
                : "bg-[#f4f4f1] text-[#999991] group-hover:bg-[#f1ede2]"
            }`}
          >

            {pad(index + 1)}

          </span>

          {/* Question */}

          <span
            className={`outfit flex-1 text-[15px] font-medium leading-[1.45] transition-colors duration-300 sm:text-[17px] lg:text-[18px] ${
              isOpen
                ? "text-[#20252b]"
                : "text-[#414141]"
            }`}
          >

            {item.q}

          </span>

          {/* Expand / Collapse Icon */}

          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-10 sm:w-10 ${
              isOpen
                ? "border-[#20252b] bg-[#20252b] text-white"
                : "border-[#e4e4de] bg-white text-[#777777] group-hover:border-[#c5a253] group-hover:text-[#9a782e]"
            }`}
          >

            <AnimatePresence mode="wait" initial={false}>

              <motion.span
                key={isOpen ? "minus" : "plus"}
                initial={{
                  opacity: 0,
                  rotate: reduceMotion ? 0 : -90,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                }}
                exit={{
                  opacity: 0,
                  rotate: reduceMotion ? 0 : 90,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.15,
                }}
              >

                {isOpen ? (
                  <Minus size={17} strokeWidth={1.8} />
                ) : (
                  <Plus size={17} strokeWidth={1.8} />
                )}

              </motion.span>

            </AnimatePresence>

          </span>

        </button>
      </h3>

      {/* Answer Panel */}

      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        aria-hidden={!isOpen}
      >

        <AnimatePresence initial={false}>

          {isOpen && (
            <motion.div
              initial={{
                height: 0,
                opacity: 0,
              }}
              animate={{
                height: "auto",
                opacity: 1,
              }}
              exit={{
                height: 0,
                opacity: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                ease: "easeInOut",
              }}
              className="overflow-hidden"
            >

              <div className="px-4 pb-5 sm:pl-[80px] sm:pr-8 sm:pb-6 lg:pl-[84px]">

                <div className="mb-3 h-px w-full bg-[#eae5d9]" />

                <p className="text-[13.5px] leading-[1.85] text-[#696969] sm:text-[15px]">

                  {item.a}

                </p>

              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </div>

    </div>
  );
}

/* =========================================
   CUSTOMER SUPPORT CARD
========================================= */

function SupportCard() {
  return (
    <div className="relative isolate overflow-hidden rounded-[24px] border border-[#e5ddca] bg-[#0040a1]/80 p-5 sm:p-5">

      {/* Decorative Rings */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 -z-10 h-44 w-44 rounded-full border-[24px] border-[#d6b65f]/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-60 w-60 rounded-full border border-[#c5a253]/20"
      />

      {/* Icon */}

      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white bg-white/80 text-[#9c7a32] sm:h-14 sm:w-14">

        <Headset
          size={26}
          strokeWidth={1.5}
        />

      </div>

      {/* Content */}

      <h3 className="outfit mt-5 text-[23px] font-medium leading-tight text-[#fff] sm:text-[26px]">

        Still have questions?

      </h3>

      <p className="mt-2 max-w-[320px] text-[13.5px] leading-[1.8] text-[#fff] sm:text-[14px]">

        Can't find the answer you're looking for?
        Our team is here to help with your product
        requirements.

      </p>

      {/* Contact Button */}

      <Link
        href="/contact"
        className="group mt-5 inline-flex w-full border-2  border-[#DFB022] items-center justify-between gap-5 rounded-full bg-[#20252b] py-1.5 pl-5 pr-1.5 text-[13px] font-medium text-white transition-all duration-300 hover:bg-[#0040a1] sm:w-auto"
      >

        Contact Our Team

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFCC2E] text-[#20252b]">

          <ArrowUpRight
            size={19}
            strokeWidth={1.8}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />

        </span>

      </Link>

      {/* Response Information */}

      <div className="mt-5 flex items-center gap-2 border-t border-[#dfd8c8] pt-4">

        <span className="h-2 w-2 shrink-0 rounded-full bg-[#25ff5f]" />

        <span className="text-[11px] font-medium text-[#fff] sm:text-[12px]">

          Our team will get back to you within 24 hours.

        </span>

      </div>

    </div>
  );
}

/* =========================================
   MAIN FAQ SECTION
========================================= */

export default function Faq() {
  const [open, setOpen] = useState(0);
  const [query, setQuery] = useState("");

  /* Search Questions and Answers */

  const filteredFaqs = useMemo(() => {
    const search = query.trim().toLowerCase();

    return faqs
      .map((item, index) => ({
        ...item,
        index,
      }))
      .filter(
        (item) =>
          !search ||
          item.q.toLowerCase().includes(search) ||
          item.a.toLowerCase().includes(search)
      );
  }, [query]);

  const handleToggle = (index) => {
    setOpen((previous) =>
      previous === index ? null : index
    );
  };

  const handleSearch = (value) => {
    setQuery(value);

    const search = value.trim().toLowerCase();

    if (!search) {
      setOpen(0);
      return;
    }

    const firstMatch = faqs.findIndex(
      (item) =>
        item.q.toLowerCase().includes(search) ||
        item.a.toLowerCase().includes(search)
    );

    setOpen(firstMatch >= 0 ? firstMatch : null);
  };

  return (
    <section
      id="faq"
      className="relative isolate overflow-hidden bg-[#f8f8f5]/20 py-12 sm:py-13"
    >

      {/* Background Decorative Shapes */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 -top-52 -z-10 h-[450px] w-[450px] rounded-full border-[60px] border-[#e8e3d6]/30"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-48 -z-10 h-[400px] w-[400px] rounded-full bg-[#eee9db]/40 blur-[100px]"
      />

      {/* Main Container */}

      <div className="mx-auto max-w-[1600px] px-4 sm:px-[5%] lg:px-[4%]">

        <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.6fr] lg:gap-14 xl:gap-20">

          {/* =================================
              LEFT CONTENT
          ================================= */}

          <Reveal direction="left">

            <div>

              {/* Section Eyebrow */}

              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#e5dfce] bg-[#f2eee2] px-3.5 py-2">

                <CircleHelp
                  size={16}
                  strokeWidth={1.7}
                  className="text-[#9c7a32]"
                />

                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8c7138] sm:text-[11px]">

                  Help & Information

                </span>

              </div>

              {/* Main Heading */}

              <h2 className="outfit mt-5 text-[34px] font-medium leading-[1.12] tracking-[-0.035em] text-[#20252b] sm:text-[44px] lg:text-[clamp(36px,3.4vw,54px)]">

                Frequently Asked

                <span className="mt-1 block font-medium italic text-[#ffcc2e]">

                  Questions.

                </span>

              </h2>

              {/* Accent Line */}

              <div className="mt-5 flex items-center gap-1.5">

                <span className="h-[3px] w-12 rounded-full bg-[#d6b65f]" />

                <span className="h-[3px] w-3 rounded-full bg-[#20252b]/20" />

              </div>

              {/* Description */}

              <p className="mt-5 max-w-[420px] text-[14px] leading-[1.85] text-[#747474] sm:text-[15px]">

                Find helpful answers about our titanium
                dioxide grades, pricing, minimum order
                quantities, delivery and technical
                documentation.

              </p>

              {/* Desktop Support Card */}

              <div className="mt-8 hidden lg:block">

                <SupportCard />

              </div>

            </div>

          </Reveal>

          {/* =================================
              RIGHT FAQ CONTENT
          ================================= */}

          <Reveal
            direction="right"
            duration={0.7}
            className="min-w-0"
          >

            <div className="min-w-0">

              {/* FAQ Header */}

              <div className="mb-4 flex items-center justify-between gap-3 sm:mb-5">

                <div className="flex items-center gap-2.5">

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#e5e5df] bg-white text-[#8c7138]">

                    <MessageCircle
                      size={18}
                      strokeWidth={1.7}
                    />

                  </span>

                  <h3 className="outfit text-[17px] font-medium text-[#20252b] sm:text-[20px]">

                    Common Questions

                  </h3>

                </div>

                <span
                  aria-live="polite"
                  className="shrink-0 rounded-full border border-[#e5e5df] bg-white px-3 py-1.5 text-[11px] font-medium tabular-nums text-[#777777] sm:text-[12px]"
                >

                  {pad(filteredFaqs.length)} Questions

                </span>

              </div>

              {/* =================================
                  FAQ SEARCH
              ================================= */}

              <div className="relative mb-5 sm:mb-6">

                <label
                  htmlFor="faq-search"
                  className="sr-only"
                >

                  Search frequently asked questions

                </label>

                <Search
                  size={19}
                  strokeWidth={1.7}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <input
                  id="faq-search"
                  type="text"
                  value={query}
                  onChange={(e) =>
                    handleSearch(e.target.value)
                  }
                  placeholder="Search your question..."
                  className="h-[50px] w-full rounded-xl border border-[#e4e4de] bg-white pl-12 pr-12 text-[14px] text-[#20252b] outline-none transition-all placeholder:text-[#999999] focus:border-[#c5a253] focus:ring-2 focus:ring-[#d6b65f]/15 sm:h-[54px] sm:rounded-2xl"
                />

                {query && (
                  <button
                    type="button"
                    onClick={() => handleSearch("")}
                    aria-label="Clear FAQ search"
                    className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#f4f4f1] text-[#777777] transition hover:bg-[#e9e9e3]"
                  >

                    <X size={15} />

                  </button>
                )}

              </div>

              {/* =================================
                  FAQ ACCORDION
              ================================= */}

              {filteredFaqs.length > 0 ? (

                <div className="flex flex-col gap-2.5 sm:gap-3">

                  {filteredFaqs.map((item) => (
                    <FAQItem
                      key={item.index}
                      item={item}
                      index={item.index}
                      isOpen={open === item.index}
                      onToggle={() =>
                        handleToggle(item.index)
                      }
                    />
                  ))}

                </div>

              ) : (

                /* Empty Search State */

                <div className="flex flex-col items-center rounded-[24px] border border-dashed border-[#dedbd0] bg-white px-5 py-12 text-center sm:py-16">

                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f5f1e7] text-[#b49a5f]">

                    <Search
                      size={28}
                      strokeWidth={1.5}
                    />

                  </span>

                  <h3 className="outfit mt-4 text-[23px] font-medium text-[#20252b]">

                    No matching questions

                  </h3>

                  <p className="mt-2 max-w-[320px] text-[13px] leading-relaxed text-[#888888]">

                    Try a different keyword or contact
                    our team for further assistance.

                  </p>

                  <button
                    type="button"
                    onClick={() => handleSearch("")}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#20252b] px-5 py-3 text-[13px] font-medium text-white transition hover:bg-[#0040a1]"
                  >

                    View All Questions

                    <ArrowRight size={15} />

                  </button>

                </div>

              )}

              {/* Bottom Information */}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 px-1">

                <p className="text-[11px] leading-relaxed text-[#92928a] sm:text-[12px]">

                  Need more information about our products?

                </p>

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#927438] transition-colors hover:text-[#0040a1]"
                >

                  Get in touch

                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />

                </Link>

              </div>

            </div>

          </Reveal>

        </div>

        {/* =================================
            MOBILE SUPPORT CARD
        ================================= */}

        <div className="mt-7 lg:hidden">

          <Reveal direction="up">

            <SupportCard />

          </Reveal>

        </div>

      </div>

    </section>
  );
}
