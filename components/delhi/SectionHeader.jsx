/* One heading block for every section on the Delhi page, so titles, rules
   and intro text always start at the same place. */
export default function SectionHeader({ title, children, center = false, className = "" }) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <span aria-hidden="true" className={`mb-4 block h-[3px] w-10 bg-[#c8921f] ${center ? "mx-auto" : ""}`} />
      <h2 className="text-balance font-serif text-[clamp(28px,3.2vw,42px)] font-semibold leading-[1.15] tracking-tight text-[#0040a1]">
        {title}
      </h2>
      {children && <p className="mt-4 text-[17px] leading-relaxed text-[#52627e]">{children}</p>}
    </div>
  );
}
