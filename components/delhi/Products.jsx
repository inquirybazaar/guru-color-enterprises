import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Img from "@/components/ui/Img";
import SectionHeader from "./SectionHeader";
import { categories, categoryCoverImages, productCount } from "@/lib/products";

export default function Products() {
  return (
    <section id="delhi-products" className="bg-white py-16 lg:py-20">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader title="Pigments, Dyes & Chemical Powders Supplied in Delhi">
            {productCount}+ listed grades across {categories.length} categories, stocked and dispatched from Adarsh Nagar,
            New Delhi. Pick a category to see grades and prices.
          </SectionHeader>
          <Link href="/products" className="btn-primary shrink-0 self-start lg:self-auto">
            View all products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {categories.map((c) => (
            <li key={c.id} className="flex">
              <Link
                href={`/products?category=${c.id}`}
                className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#dbe6f5] bg-white transition hover:border-[#0040a1] hover:shadow-soft"
              >
                <div className="relative aspect-square w-full bg-[#0a2a63]">
                  <Img
                    src={categoryCoverImages(c.id)}
                    alt={c.label}
                    className="absolute inset-0 h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1 p-4">
                  <h3 className="line-clamp-2 font-serif text-[17px] font-semibold leading-tight text-[#0040a1]">
                    {c.label}
                  </h3>
                  <p className="line-clamp-2 text-[13.5px] leading-snug text-[#52627e]">{c.tagline}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
