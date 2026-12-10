import Link from "next/link";


export default function CTA({
  eyebrow = "Get a quote",
  title = "Need Titanium Dioxide for your business?",
  text = "Tell us the grade and quantity you need. We'll reply with availability and the best price, usually the same day.",
  phone = "+918287326940", 
  whatsapp = "+918287326940", 
  contactHref = "/contact",
}) {
  return (
    <section className="bg-white py-14">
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

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={contactHref}
              className="inline-flex w-full items-center justify-center rounded-full bg-amber-500 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-amber-900/20 transition hover:-translate-y-0.5 hover:bg-amber-600 sm:w-auto"
            >
              Request a quote
            </Link>

            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 sm:w-auto"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M20.5 3.5A11.9 11.9 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.4-1.7a11.9 11.9 0 0 0 5.6 1.4c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.4-8.3ZM12 21.7c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.800 1 1-3.700-.2-.4a9.800 9.800 0 0 1-1.500-5.200c0-5.400 4.400-9.800 9.900-9.800 2.600 0 5.100 1 6.900 2.900a9.700 9.700 0 0 1 2.900 6.900c0 5.400-4.400 9.900-9.800 9.900Zm5.400-7.400c-.3-.1-1.800-.9-2-1s-.5-.1-.7.100l-.9 1.100c-.2.200-.3.200-.6.100a8 8 0 0 1-4-3.500c-.3-.5.300-.5.900-1.600.1-.2 0-.4 0-.5l-.9-2.200c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.100-.8.400-.3.300-1 1-1 2.500s1.100 2.900 1.200 3.100c.1.200 2.100 3.200 5.100 4.500 1.900.8 2.600.9 3.600.7.600-.1 1.800-.7 2-1.400.3-.7.300-1.300.2-1.400-.1-.2-.3-.3-.6-.4Z" />
              </svg>
              Chat on WhatsApp
            </a>

           <a
  href={`tel:${phone}`}
  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ef0707] px-7 py-3 text-sm font-semibold text-white shadow-md shadow-red-900/20 transition hover:-translate-y-0.5 hover:bg-[#c90606] sm:w-auto"
>
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1 1 .4 1.900.7 2.800a2 2 0 0 1-.5 2.100L8.100 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.300 1.800.6 2.800.7a2 2 0 0 1 1.700 2Z" />
              </svg>
              Call now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}