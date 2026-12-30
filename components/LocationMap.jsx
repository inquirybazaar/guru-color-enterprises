
import { MapPin } from "lucide-react";

export default function LocationMap() {
  return (
    <div className="relative sm:block hidden h-[280px] w-full overflow-hidden rounded-[18px] border border-[#dce6f2] bg-white shadow-[0_5px_20px_rgba(20,55,100,0.035)] sm:h-[380px] lg:h-[460px]">

      <iframe
        title="Guruji Colours Enterprises location"
        src="https://www.google.com/maps?q=Guruji%20Colours%2C%20Adarsh%20Nagar%2C%20Delhi&output=embed"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full border-0"
      />

      <a
        href="https://www.google.com/maps/search/?api=1&query=Guruji+Colours"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-3 top-3 z-10 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-bold text-[#0040a1] shadow-lg ring-1 ring-[#dce6f2] transition-all duration-300 hover:bg-[#0040a1] hover:text-white"
      >
        <MapPin className="h-4 w-4" />
        Open in Google Maps
      </a>
    </div>
  );
}
