import SectionHeader from "./SectionHeader";

const tips = [
  ["Rutile or anatase?", "Rutile gives higher opacity and weather resistance, so it suits exterior paint and plastics. Anatase gives a bluer white for interior coatings, paper and footwear."],
  ["Match the grade to your process", "Chloride and sulfate-process grades behave differently in dispersion and gloss. Tell us your system and we narrow the shortlist."],
  ["Ask for COA and TDS first", "Check the certificate of analysis and technical data sheet against your spec before you commit to a full-size order."],
  ["Plan around Delhi's goods-vehicle timings", "Commercial vehicles face entry-time limits in many parts of Delhi. Share your unloading window and we schedule dispatch around it."],
];

export default function BuyingTips() {
  return (
    <section id="delhi-tips" className="bg-[#f2f6ff] py-16 lg:py-20">
      <div className="container-x">
        <SectionHeader title="Buying Guide for Delhi Manufacturers" />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {tips.map(([title, text]) => (
            <article key={title} className="border-t-[3px] border-[#c8921f] pt-4">
              <h3 className="font-serif text-[19px] font-semibold leading-snug text-[#102044]">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#52627e]">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
