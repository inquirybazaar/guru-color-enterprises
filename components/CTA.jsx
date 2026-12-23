
"use client";

import { useState, useId } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Phone,
  FlaskConical,
  Clock3,
  PackageCheck,
  Headset,
  MessageSquareText,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import QuoteModal from "@/components/ui/QuoteModal";
import { handleCallClick, handleWhatsappClick } from "@/lib/track";

/* =========================================
   MOLECULAR BACKGROUND
========================================= */

function MolecularPattern() {
  const gradientId = useId();

  const nodes = [
    [50, 80, 16],
    [130, 130, 24],
    [210, 65, 18],
    [290, 130, 30],
    [380, 65, 22],
    [450, 140, 16],
    [290, 230, 18],
    [380, 290, 25],
    [470, 230, 14],
  ];

  const connections = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [3, 6],
    [6, 7],
    [7, 8],
    [8, 5],
  ];

  return (
    <svg
      viewBox="0 0 520 340"
      className="pointer-events-none absolute -right-20 -top-12 w-[400px] opacity-[0.13] sm:w-[550px] lg:w-[650px]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradientId}>
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#82b8ff" />
        </radialGradient>
      </defs>

      {connections.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="#ffffff"
          strokeWidth="3"
        />
      ))}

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
   SERVICE HIGHLIGHTS
========================================= */

const highlights = [
  {
    icon: Clock3,
    title: "Quick Response",
  },
  {
    icon: PackageCheck,
    title: "Product Availability",
  },
  {
    icon: Headset,
    title: "Expert Assistance",
  },
];

/* =========================================
   MAIN CTA COMPONENT
========================================= */

export default function CTA({
  eyebrow = "Let's Work Together",
  title = "Need Titanium Dioxide for your business?",
  text = "Tell us the grade and quantity you need. We'll reply with availability and the best price, usually the same day.",
  phone = "+918287326940",
  whatsapp = "+918287326940",
}) {
  const [quoteOpen, setQuoteOpen] = useState(false);

  const waNumber = whatsapp.replace(/\D/g, "");

  const whatsappMessage = encodeURIComponent(
    "Hello, I would like to enquire about Titanium Dioxide grades, pricing and availability."
  );

  return (
    <section className="relative overflow-hidden bg-white py-8 sm:py-12 ">

      <div className="mx-auto max-w-[1600px] px-4 sm:px-[5%] lg:px-[4%]">

        {/* =================================
            MAIN CTA CONTAINER
        ================================= */}

        <div className="relative isolate overflow-hidden rounded-[26px] bg-gradient-to-br from-[#002456] via-[#0040a1] to-[#0755bc] shadow-[0_25px_60px_-25px_rgba(0,64,161,0.45)] sm:rounded-[36px]">

          {/* Background Decorations */}

          <MolecularPattern />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full bg-[#4285e8]/30 blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 h-[400px] w-[400px] rounded-full border border-white/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-44 -top-44 h-[500px] w-[500px] rounded-full border border-white/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-56 -top-56 h-[600px] w-[600px] rounded-full border border-white/10"
          />

          {/* Subtle Grid Pattern */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "45px 45px",
            }}
          />

          {/* =================================
              MAIN CONTENT
          ================================= */}

          <div className="relative grid items-center gap-8 px-5 py-8 sm:gap-5 sm:px-10 sm:pt-12  md:grid-cols-[1.2fr_0.8fr] ">

            {/* =================================
                LEFT CONTENT
            ================================= */}

            <div>

              {/* Eyebrow */}

              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-2 backdrop-blur-sm sm:px-4">

                <span className="relative flex h-2 w-2 shrink-0">

                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFCC2E] opacity-60 motion-reduce:animate-none" />

                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFCC2E]" />

                </span>

                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-[11px]">
                  {eyebrow}
                </span>

              </div>

              {/* Main Heading */}

              <h2 className="outfit mt-5 max-w-[700px] text-[30px] font-medium leading-[1.15] tracking-[-0.035em] text-white sm:mt-6 sm:text-[42px] lg:text-[clamp(34px,3.1vw,52px)]">

                {title}

              </h2>

              {/* Yellow Accent */}

              <div className="mt-5 flex items-center gap-1.5">

                <span className="h-[3px] w-12 rounded-full bg-[#FFCC2E]" />

                <span className="h-[3px] w-3 rounded-full bg-white/40" />

              </div>

              {/* Description */}

              <p className="mt-5 max-w-[580px] text-[14px] leading-[1.8] text-[#d3e3fa] sm:text-[16px]">

                {text}

              </p>

              {/* Service Highlights */}

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-8 sm:gap-x-6">

                {highlights.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-2"
                    >

                      <Icon
                        size={17}
                        strokeWidth={1.7}
                        className="shrink-0 text-[#FFCC2E]"
                      />

                      <span className="text-[11px] font-medium text-white/85 sm:text-[12px]">
                        {item.title}
                      </span>

                    </div>
                  );
                })}

              </div>

            </div>

            {/* =================================
                RIGHT CONTACT CARD
            ================================= */}

            <div className="relative rounded-[24px] border border-white/20 bg-white/[0.09] p-2 backdrop-blur-xl sm:rounded-[28px] sm:p-2.5">

              <div className="rounded-[18px] bg-white p-5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.3)] sm:rounded-[21px] sm:p-7">

                {/* Card Heading */}

                <div className="flex items-center gap-3.5">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#edf5ff] text-[#0040a1] sm:h-14 sm:w-14">

                    <FlaskConical
                      size={25}
                      strokeWidth={1.6}
                    />

                  </div>

                  <div>

                    <h3 className="outfit text-[20px] font-semibold leading-tight text-[#152b47] sm:text-[23px]">

                      Let's Discuss Your Needs

                    </h3>

                    <p className="mt-1 text-[12px] text-[#71849c] sm:text-[13px]">

                      Connect with our product specialists.

                    </p>

                  </div>

                </div>

                {/* Primary Quote Button */}

                <button
                  type="button"
                  onClick={() => setQuoteOpen(true)}
                  className="group relative mt-6 flex w-full items-center justify-between overflow-hidden rounded-2xl bg-[#FFCC2E] py-3 pl-4 pr-3 text-left text-[#142d4e] transition-all duration-300 hover:bg-[#ffd957] hover:shadow-[0_8px_25px_-8px_rgba(255,204,46,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0040a1] sm:pl-5"
                >

                  {/* Button Shine */}

                  <span className="pointer-events-none absolute inset-y-0 -left-20 w-12 skew-x-[-20deg] bg-white/30 transition-all duration-700 group-hover:left-[120%]" />

                  <span className="relative flex items-center gap-3">

                    <MessageSquareText
                      size={22}
                      strokeWidth={1.8}
                      className="shrink-0"
                    />

                    <span>

                      <span className="block text-[14px] font-bold sm:text-[15px]">

                        Request a Quote

                      </span>

                      <span className="mt-0.5 block text-[10px] font-medium text-[#142d4e]/70 sm:text-[11px]">

                        Share your product requirements

                      </span>

                    </span>

                  </span>

                  <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0040a1] text-white transition-transform duration-300 group-hover:rotate-[-8deg]">

                    <ArrowUpRight
                      size={20}
                      strokeWidth={1.8}
                    />

                  </span>

                </button>

                {/* Divider */}

                <div className="my-5 flex items-center gap-3">

                  <span className="h-px flex-1 bg-[#e6edf5]" />

                  <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#8494a8]">

                    Or connect directly

                  </span>

                  <span className="h-px flex-1 bg-[#e6edf5]" />

                </div>

                {/* =================================
                    DIRECT CONTACT OPTIONS
                ================================= */}

                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">

                  {/* WhatsApp */}

                  <a
                    href={`https://wa.me/${waNumber}?text=${whatsappMessage}`}
                    onClick={() => handleWhatsappClick()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with us on WhatsApp"
                    className="group flex min-w-0 flex-col items-start rounded-2xl border border-[#dceee4] bg-[#f3fbf6] p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25D366]/50 hover:bg-[#eaf9ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168b46] sm:p-4"
                  >

                    <div className="flex w-full items-center justify-between">

                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#25D366] text-white sm:h-10 sm:w-10">

                        <FaWhatsapp size={22} />

                      </span>

                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.8}
                        className="text-[#168b46] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />

                    </div>

                    <span className="mt-3 text-[13px] font-semibold text-[#17663b] sm:text-[14px]">

                      WhatsApp

                    </span>

                    <span className="mt-0.5 text-[10px] leading-relaxed text-[#648674] sm:text-[11px]">

                      Start a conversation

                    </span>

                  </a>

                  {/* Call Now */}

                  <a
                    href={`tel:${phone}`}
                    onClick={() => handleCallClick()}
                    aria-label="Call our product specialists"
                    className="group flex min-w-0 flex-col items-start rounded-2xl border border-[#dce6f5] bg-[#f3f7fd] p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0040a1]/40 hover:bg-[#eaf2ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0040a1] sm:p-4"
                  >

                    <div className="flex w-full items-center justify-between">

                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0040a1] text-white sm:h-10 sm:w-10">

                        <Phone
                          size={19}
                          strokeWidth={1.8}
                        />

                      </span>

                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.8}
                        className="text-[#0040a1] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />

                    </div>

                    <span className="mt-3 text-[13px] font-semibold text-[#0040a1] sm:text-[14px]">

                      Call Us

                    </span>

                    <span className="mt-0.5 text-[10px] leading-relaxed text-[#71849c] sm:text-[11px]">

                      Speak with our team

                    </span>

                  </a>

                </div>

              </div>

            </div>

          </div>

          {/* =================================
              BOTTOM INFORMATION BAR
          ================================= */}

          <div className="relative flex flex-col items-start justify-between gap-3 border-t border-white/10 bg-black/[0.08] px-5 py-4 sm:flex-row sm:items-center sm:px-10 lg:px-14 xl:px-20">

            <div className="flex items-center gap-2.5">

              <span className="h-2 w-2 shrink-0 rounded-full bg-[#FFCC2E]" />

              <p className="text-[11px] font-medium leading-relaxed text-white/75 sm:text-[12px]">

                Titanium Dioxide solutions for diverse industrial applications.

              </p>

            </div>

            <a
              href={`tel:${phone}`}
              onClick={() => handleCallClick()}
              className="group inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-[#FFCC2E] transition-colors hover:text-white"
            >

              Talk to our experts

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />

            </a>

          </div>

        </div>

      </div>

      {/* Quote Modal */}

      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
      />

    </section>
  );
}
