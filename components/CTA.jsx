"use client";

import { useState } from "react";
import QuoteModal from "@/components/ui/QuoteModal";
import { handleCallClick, handleWhatsappClick } from "@/lib/track";

export default function CTA({
  eyebrow = "Get a quote",
  title = "Need Titanium Dioxide for your business?",
  text = "Tell us the grade and quantity you need. We'll reply with availability and the best price, usually the same day.",
  phone = "+918287326940",
  whatsapp = "+918287326940",
}) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  // wa.me links only accept digits (no "+", spaces or dashes)
  const waNumber = whatsapp.replace(/\D/g, "");

  return (
    <section className="bg-white py-6">
      <div className="mirror-card relative w-full overflow-hidden rounded-3xl border border-amber-100 bg-white px-6 py-12 text-center shadow-lg shadow-slate-900/10 sm:px-12">
        {/* colourless mirror shine */}
        <span
          aria-hidden="true"
          className="mirror-sweep pointer-events-none absolute left-0 top-0 z-0 h-full w-1/4 bg-gradient-to-r from-transparent via-slate-300/40 to-transparent"
        />

        <div className="relative z-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-700">
            {eyebrow}
          </p>
          <h2 className="mx-auto mt-2 max-w-4xl text-2xl font-bold text-slate-900 sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-600">
            {text}
          </p>

          {/* Mobile: 2-column grid (quote spans both columns). sm+: single centered row */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-row sm:items-center sm:justify-center">
            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="col-span-2 inline-flex w-full items-center justify-center rounded-full bg-amber-500 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-amber-900/20 transition hover:-translate-y-0.5 hover:bg-amber-600 sm:w-auto"
            >
              Request a quote
            </button>

            <a
              href={`https://wa.me/${waNumber}`}
              onClick={() => handleWhatsappClick()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 sm:w-auto sm:px-7"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
                <path d="M20.5 3.5A11.9 11.9 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.4-1.7a11.9 11.9 0 0 0 5.6 1.4c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.4-8.3ZM12 21.7c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.8 9.8 0 0 1-1.5-5.2c0-5.4 4.4-9.8 9.9-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.9-9.8 9.9Zm5.4-7.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z" />
              </svg>
              <span className="sm:hidden">WhatsApp</span>
              <span className="hidden sm:inline">Chat on WhatsApp</span>
            </a>

            <a
              href={`tel:${phone}`}
              onClick={() => handleCallClick()}
              aria-label="Call now"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ef0707] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-red-900/20 transition hover:-translate-y-0.5 hover:bg-[#c90606] sm:w-auto sm:px-7"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
              </svg>
              <span className="sm:hidden">Call</span>
              <span className="hidden sm:inline">Call now</span>
            </a>
          </div>
        </div>
      </div>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </section>
  );
}