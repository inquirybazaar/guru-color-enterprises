import SectionHeader from "./SectionHeader";

const areas = [
  ["North & North-West Delhi", "Narela, Bawana, Badli, Wazirpur, Mangolpuri, Rohini, Jahangirpuri, Adarsh Nagar"],
  ["West & South-West Delhi", "Mundka, Naraina, Mayapuri, Kirti Nagar, Najafgarh, Udyog Nagar"],
  ["South & South-East Delhi", "Okhla, Mohan Co-operative, Lajpat Nagar, Badarpur, Mehrauli"],
  ["East Delhi & Shahdara", "Patparganj, Jhilmil, Shahdara, Anand Vihar, Seemapuri, Mayur Vihar"],
  ["Central & Old Delhi", "Lawrence Road, Karol Bagh, Sadar Bazar, Chandni Chowk, Bara Hindu Rao"],
];

export default function Areas() {
  return (
    <section id="delhi-areas" className="bg-white py-16 lg:py-20">
      <div className="container-x">
        <SectionHeader title="Industrial Areas and Markets We Supply Across Delhi">
          We serve manufacturers, traders and workshops in every zone of Delhi. Dispatch mode and delivery time are
          confirmed with your quote.
        </SectionHeader>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {areas.map(([zone, markets]) => (
            <li key={zone} className="flex flex-col gap-2 border-t-[3px] border-[#0040a1] pt-4">
              <h3 className="font-serif text-[19px] font-semibold leading-snug text-[#102044]">{zone}</h3>
              <p className="text-[15px] leading-relaxed text-[#52627e]">{markets}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
