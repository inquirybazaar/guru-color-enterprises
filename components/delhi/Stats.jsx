"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { yearsInBusiness, industries } from "@/lib/company";
import { categories } from "@/lib/products";

function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) return setN(to);
    const controls = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref}>
      {n.toLocaleString("en-IN")}
      <span className="text-[#e6c778]">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  const stats = [
    { to: yearsInBusiness(), suffix: "+", label: "Years in business" },
    { to: 280, suffix: "+", label: "Raw materials supplied" },
    { to: categories.length, suffix: "", label: "Core product categories" },
    { to: industries.length, suffix: "", label: "Industries served" },
  ];

  return (
    <section aria-label="Guruji Colours Enterprises in numbers" className="bg-white pb-16 lg:pb-20">
      <div className="container-x">
        <dl className="grid grid-cols-2 gap-y-10 rounded-3xl bg-[#0f1f4b] px-6 py-10 text-white lg:grid-cols-4 lg:divide-x lg:divide-white/15 lg:py-12">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center px-4 text-center">
              <dd className="order-1 font-serif text-4xl font-semibold leading-none lg:text-5xl">
                <CountUp to={s.to} suffix={s.suffix} />
              </dd>
              <dt className="order-2 mt-3 text-sm font-medium text-white/70">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
