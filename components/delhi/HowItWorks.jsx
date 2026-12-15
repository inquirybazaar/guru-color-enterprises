import SectionHeader from "./SectionHeader";

const steps = [
  ["Share your requirement", "Call, WhatsApp or fill the form with the product, quantity and your application."],
  ["Get a grade recommendation", "We suggest the grade that fits your process and send a quote with packing and price."],
  ["Confirm and dispatch", "Approve the quote and we dispatch from New Delhi with a GST invoice, SDS and COA."],
  ["Receive and review", "Check the material on arrival. If something is off, talk to the same team that supplied it."],
];

export default function HowItWorks() {
  return (
    <section className="bg-[#f2f6ff] py-16 lg:py-20">
      <div className="container-x">
        <SectionHeader title="From Enquiry to Delivery in Four Steps" />
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], i) => (
            <li key={title} className="flex flex-col gap-3 border-t-[3px] border-[#0040a1] pt-5">
              <span className="font-serif text-[15px] font-semibold text-[#c8921f]">Step {i + 1}</span>
              <h3 className="text-[19px] font-bold leading-snug text-[#102044]">{title}</h3>
              <p className="text-[15px] leading-relaxed text-[#52627e]">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
