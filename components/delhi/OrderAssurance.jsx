import { FileText, FlaskConical, PackageCheck, Truck } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { company } from "@/lib/company";

const promises = [
  [FileText, "GST invoice on every order", `Billed under GSTIN ${company.gst}, so you can claim input tax credit where eligible.`],
  [FlaskConical, "SDS and COA with every order", "Plus technical information and sample options for your application on request."],
  [PackageCheck, "Industrial packing", "Most powders ship in standard 25 kg bags. Packing and minimum order quantity are confirmed with your enquiry."],
  [Truck, "Dispatch across India", "Share your pin code and we confirm the dispatch mode and expected delivery time."],
];

export default function OrderAssurance() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="container-x grid items-start gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
        <SectionHeader title="What You Get with Every Order">
          Confirmed with your quote, so there are no surprises when the material arrives.
        </SectionHeader>
        <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {promises.map(([Icon, title, text]) => (
            <li key={title} className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e8f1ff] text-[#0040a1]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[17px] font-bold text-[#102044]">{title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-[#52627e]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
