
const cities = ["Gurugram", "Noida", "Ghaziabad", "Faridabad", "Sonipat", "Bahadurgarh"];

export default function NearbyCities() {
  return (
    <section className="bg-white py-14">
      <div className="container-x">
        <h2 className="font-serif text-[24px] font-semibold text-[#0040a1]">Also Supplying Across Delhi NCR</h2>
        <ul className="mt-5 flex flex-wrap gap-3">
          {cities.map((city) => (
            <li key={city} className="rounded-full border border-[#cfdcee] bg-[#f8fbff] px-5 py-2 text-[15px] font-semibold text-[#102044]">
              {city}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
