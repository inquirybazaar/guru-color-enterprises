import Link from "next/link";
import SectionHeader from "./SectionHeader";
import { categories, getProductsByCategory, formatPrice, SHOW_PRICES } from "@/lib/products";

// One representative priced product per category, taken from the live catalogue
const rows = categories
  .map((c) => {
    const p = getProductsByCategory(c.id).find((x) => x.price);
    return p ? { slug: p.slug, name: p.name, category: c.label, price: p.price, unit: p.priceUnit } : null;
  })
  .filter(Boolean);

const needs = [
  ["Paint & coating makers", "Rutile TiO₂ for exterior systems, anatase for interior paints, plus oxide and organic pigments for shades."],
  ["Plastic compounders & masterbatch units", "Rutile TiO₂, pigment powders, carbon black and calcium carbonate filler masterbatch."],
  ["Ink manufacturers", "Rutile and anatase TiO₂, organic pigment powders and carbon black for dispersion and colour strength."],
  ["Rubber & footwear units", "Carbon black, zinc oxide and iron oxide, with anatase TiO₂ for white footwear compounds."],
  ["Textile & fuel colouring", "Cationic dyes for acrylic fibres and solvent dyes for fuels, waxes and lubricants."],
];

export default function PriceList() {
  if (!SHOW_PRICES) return null;
  return (
    <section id="delhi-prices" className="bg-[#f2f6ff] py-16 lg:py-20">
      <div className="container-x">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeader title="Indicative Price List for Delhi Buyers">
              One popular grade from each category. Prices move with grade, quantity, packing and market conditions, so
              treat these as a guide and ask for a confirmed quote.
            </SectionHeader>
            <a href="#delhi-quote" className="btn-primary mt-7">Get a confirmed quote</a>
          </div>

          <div className="min-w-0 overflow-x-auto rounded-2xl border border-[#dbe6f5] bg-white">
            <table className="w-full min-w-[560px] text-left text-[15px]">
              <thead>
                <tr className="border-b-2 border-[#0040a1] text-[#0040a1]">
                  <th scope="col" className="px-5 py-3.5 font-bold">Product</th>
                  <th scope="col" className="px-5 py-3.5 font-bold">Category</th>
                  <th scope="col" className="px-5 py-3.5 text-right font-bold">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6eef9]">
                {rows.map((r) => (
                  <tr key={r.slug}>
                    <td className="px-5 py-3.5 font-semibold text-[#102044]">
                      <Link href={`/products/${r.slug}`} className="hover:text-[#0040a1] hover:underline">{r.name}</Link>
                    </td>
                    <td className="px-5 py-3.5 text-[#52627e]">{r.category}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right font-bold text-[#102044]">
                      {formatPrice(r.price)}{r.unit ? ` / ${r.unit}` : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <h3 className="mt-14 font-serif text-[26px] font-semibold text-[#102044]">What Different Delhi Buyers Usually Need</h3>
        <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-5">
          {needs.map(([who, what]) => (
            <div key={who} className="border-l-[3px] border-[#c8921f] pl-4">
              <dt className="text-[17px] font-bold text-[#102044]">{who}</dt>
              <dd className="mt-1 text-[15px] leading-relaxed text-[#52627e]">{what}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
