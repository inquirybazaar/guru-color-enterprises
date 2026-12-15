import { Layers, FlaskConical, PackageCheck, Truck, CheckCircle2 } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { yearsInBusiness } from "@/lib/company";

const reasons = [
  {
    icon: FlaskConical,
    problem: "Not sure which TiO₂ grade suits your product",
    fix: "Tell us your application (exterior paint, plastic film, ink, rubber). We match rutile, anatase, chloride or sulfate-process grades to it.",
  },
  {
    icon: Layers,
    problem: "Buying from five suppliers for one formulation",
    fix: "Titanium dioxide, pigment powders, carbon black, oxides, dyes and filler masterbatch from one supplier, on one invoice.",
  },
  {
    icon: PackageCheck,
    problem: "Quality that changes from batch to batch",
    fix: `Grades from established producers, handled through ISO-certified processes for ${yearsInBusiness()}+ years. SDS and COA with every order.`,
  },
  {
    icon: Truck,
    problem: "Stock that arrives after your production slot",
    fix: "We dispatch from Adarsh Nagar, New Delhi, and confirm dispatch mode and timeline for your pin code before you order.",
  },
];

export default function WhyBuyFromUs() {
  return (
    <section className="bg-[#f2f6ff] py-16 lg:py-20">
      <div className="container-x">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <SectionHeader title="Why Delhi Manufacturers Buy Their Raw Materials from Us">
            These are the four problems we hear most from paint, plastics, ink and rubber units in Delhi NCR, and how we
            handle them.
          </SectionHeader>
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#dbe6f5] bg-[#0a2a63]">
            <img
              src="/images/why.webp"
              alt="Titanium dioxide and pigment powders supplied by Guruji Colours Enterprises"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {reasons.map(({ icon: Icon, problem, fix }) => (
            <li key={problem} className="flex flex-col overflow-hidden rounded-2xl border border-[#dbe6f5] bg-white">
              <div className="flex min-h-[112px] items-start gap-4 border-b border-[#e6eef9] bg-[#f8fbff] p-5">
                <Icon className="mt-0.5 h-8 w-8 shrink-0 text-[#0040a1]" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="text-[17px] font-bold leading-snug text-[#102044]">{problem}</h3>
              </div>
              <div className="flex flex-1 gap-3 p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#08732b]" aria-hidden="true" />
                <p className="text-[15.5px] leading-relaxed text-[#354155]">{fix}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
