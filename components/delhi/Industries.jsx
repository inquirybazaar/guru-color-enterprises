import Link from "next/link";
import SectionHeader from "./SectionHeader";

const industries = [
  ["Paint & coatings", "Rutile and anatase TiO₂, oxide and organic pigments", "/industries/indus_2.png"],
  ["Plastics & masterbatch", "TiO₂, pigment powders, carbon black, CaCO₃ filler masterbatch", "/industries/plastic_polymers.png"],
  ["Adhesives & sealants", "Pigments and fillers for adhesive and sealant formulations", "/industries/adhesive.png"],
  ["Rubber & conveyor belts", "Carbon black, zinc oxide and iron oxide", "/industries/rubber.png"],
  ["Road marking", "Rutile TiO₂ for thermoplastic road-marking paint", "/industries/construction.png"],
];

export default function Industries() {
  return (
    <section id="delhi-industries" className="bg-white py-16 lg:py-20">
      <div className="container-x">
        <SectionHeader title="Industries We Supply in Delhi NCR">
          The same grades go into very different products. Here is where our customers use them most.
        </SectionHeader>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {industries.map(([name, detail, image]) => (
            <li key={name} className="flex">
              <article className="flex w-full flex-col overflow-hidden rounded-2xl border border-[#dbe6f5] bg-white">
                <div className="aspect-[4/3] w-full border-b border-[#e6eef9] bg-white p-3">
                  <img src={image} alt={`${name} applications`} loading="lazy" className="h-full w-full object-contain" />
                </div>
                <div className="flex flex-1 flex-col gap-1.5 p-5">
                  <h3 className="font-serif text-[18px] font-semibold leading-snug text-[#102044]">{name}</h3>
                  <p className="text-[14.5px] leading-relaxed text-[#52627e]">{detail}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[15px] text-[#52627e]">
          Also supplying adhesive, footwear, brake lining, ceramic, lubricant and water-treatment units.{" "}
          <Link href="/about" className="font-semibold text-[#0040a1] underline underline-offset-2">About our range</Link>
        </p>
      </div>
    </section>
  );
}
