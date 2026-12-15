import SectionHeader from "./SectionHeader";
import { company } from "@/lib/company";

const faqs = [
  ["Which titanium dioxide grades do you supply in Delhi?", "We stock more than 50 rutile and anatase TiO₂ grades from global, Indian and Chinese producers, for paints, coatings, plastics, inks, rubber and road marking. Tell us your application and we recommend the grade."],
  ["Do you supply anything besides titanium dioxide?", "Yes. Our range also covers pigment powders, carbon black, oxide powders, solvent and cationic dyes, chemical powders and calcium carbonate filler masterbatch, plus resins, stearates and road-marking materials."],
  ["What is the price of titanium dioxide in Delhi?", "Prices on our product pages are indicative and change with grade, quantity, packing and market conditions. Send your requirement for a confirmed quote."],
  ["What is the packing and minimum order quantity?", "Most powders are supplied in standard 25 kg industrial bags. Packing and MOQ are confirmed with your enquiry."],
  ["Do you deliver to all areas of Delhi and outside it?", "Yes. We supply every zone of Delhi and dispatch across India. Share your pin code and we confirm the dispatch mode and expected delivery time."],
  ["Can I get a technical data sheet or sample?", "Yes. Tell us your application and we share the available technical information and discuss sample options."],
  ["Do you give a GST invoice?", `Yes, every order comes with a GST invoice. Our GSTIN is ${company.gst}.`],
  ["Where are you located and how can I contact you?", `We are at ${company.address}. Call or WhatsApp ${company.phone}, or email ${company.email}.`],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function Faqs() {
  return (
    <section id="delhi-faqs" className="bg-white py-16 lg:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container-x">
        <SectionHeader title="Titanium Dioxide & Pigments in Delhi: FAQs" center />
        <div className="mx-auto mt-10 max-w-[880px]">
          {faqs.map(([question, answer], i) => (
            <details key={question} open={i === 0} className="group border-b border-[#dbe6f5] py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[18px] font-bold leading-snug text-[#102044]">{question}</h3>
                <span aria-hidden="true" className="text-2xl leading-none text-[#0040a1] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-[16px] leading-relaxed text-[#52627e]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
