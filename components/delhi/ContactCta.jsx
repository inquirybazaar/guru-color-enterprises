"use client";

import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { company, whatsappLink } from "@/lib/company";
import { handleCallClick, handleWhatsappClick } from "@/lib/track";

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`;

export default function ContactCta() {
  return (
    <section id="delhi-contact" className="bg-[#f2f6ff] py-16 lg:py-20">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col items-start gap-6">
          <SectionHeader title="Need Titanium Dioxide or Pigments in Delhi?">
            Send us the product, quantity and delivery location. You get a grade recommendation and a quote, with
            nothing to pay until you approve it.
          </SectionHeader>
          <div className="flex flex-wrap gap-3">
            <a href="#delhi-quote" className="btn-primary">Request a quote</a>
            <a
              href={`tel:${company.phoneHref}`}
              onClick={() => handleCallClick({ source: "website" })}
              className="btn-outline"
            >
              <Phone className="h-4 w-4" /> Call {company.phone}
            </a>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-5 rounded-2xl border border-[#dbe6f5] bg-white p-6">
          <h3 className="font-serif text-[22px] font-semibold text-[#0040a1]">{company.name}</h3>
          <address className="flex flex-col gap-3 text-[15px] not-italic text-[#354155]">
            <p className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0040a1]" aria-hidden="true" /><span className="break-words">{company.address}</span></p>
            <p className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0040a1]" aria-hidden="true" />
              <a href={`tel:${company.phoneHref}`} onClick={() => handleCallClick({ source: "website" })} className="underline">{company.phone}</a>
            </p>
            <p className="flex gap-3"><MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#0040a1]" aria-hidden="true" />
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" onClick={() => handleWhatsappClick({ source: "website" })} className="underline">WhatsApp us</a>
            </p>
            <p className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0040a1]" aria-hidden="true" />
              <a href={`mailto:${company.email}`} className="break-all underline">{company.email}</a>
            </p>
          </address>
          <iframe
            title={`Map to ${company.name}, Adarsh Nagar, New Delhi`}
            loading="lazy"
            src={mapSrc}
            className="h-[220px] w-full rounded-xl border border-[#dbe6f5]"
          />
          <a href={mapLink} target="_blank" rel="noopener noreferrer" className="text-[15px] font-semibold text-[#0040a1] underline underline-offset-2">
            Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
