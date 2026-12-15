"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Send } from "lucide-react";
import { submitEnquiry } from "@/lib/submitEnquiry";
import { getProductBySlug } from "@/lib/products";

const field =
  "w-full rounded-[12px] border border-[#cfdcee] bg-white px-4 py-3 text-[14px] text-[#101d3d] outline-none transition focus:border-[#0040a1] focus:ring-4 focus:ring-[#0040a1]/10";


export default function ContactForm() {
  const params = useSearchParams();
  const [form, setForm] = useState({ name: "", phone: "", email: "", product: "", message: "" });

  useEffect(() => {
    const p = getProductBySlug(params.get("product") || "");
    if (p) setForm((f) => ({ ...f, product: p.name }));
  }, [params]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      await submitEnquiry(form);
      setForm({ name: "", phone: "", email: "", product: "", message: "" });
      setStatus("sent");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-[18px] border border-[#dce6f2] bg-white p-8 text-center">
        <h2 className="text-[22px] font-extrabold text-[#102044]">Thank you</h2>
        <p className="mt-2 text-[14px] text-[#687792]">Your enquiry has been received. Our team will contact you shortly.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-4 text-sm font-semibold text-[#0040a1] underline">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[18px] border border-[#dce6f2] bg-white p-6 shadow-[0_5px_20px_rgba(20,55,100,0.035)] sm:p-8">
      <h2 className="text-[22px] font-extrabold tracking-[-0.02em] text-[#102044]">Request a quote</h2>
      <p className="mt-1 text-[13px] text-[#687792]">Tell us the product, quantity and delivery location.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-[12px] font-bold text-[#18315b]">Name
          <input required value={form.name} onChange={set("name")} className={`${field} mt-1.5`} autoComplete="name" />
        </label>
        <label className="block text-[12px] font-bold text-[#18315b]">Phone
          <input required type="tel" value={form.phone} onChange={set("phone")} className={`${field} mt-1.5`} autoComplete="tel" />
        </label>
        <label className="block text-[12px] font-bold text-[#18315b] sm:col-span-2">Email
          <input required type="email" value={form.email} onChange={set("email")} className={`${field} mt-1.5`} autoComplete="email" />
        </label>
        <label className="block text-[12px] font-bold text-[#18315b] sm:col-span-2">Product
          <input value={form.product} onChange={set("product")} placeholder="e.g. Rutile Titanium Dioxide" className={`${field} mt-1.5`} />
        </label>
        <label className="block text-[12px] font-bold text-[#18315b] sm:col-span-2">Message
          <textarea required rows={5} value={form.message} onChange={set("message")} className={`${field} mt-1.5 resize-y`} />
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-4 text-sm font-semibold text-red-600">
          {error}
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className="btn-primary mt-6 !px-7 !py-3.5 !text-[14px] disabled:opacity-60">
        {status === "sending" ? "Sending..." : "Send enquiry"} <Send size={15} />
      </button>
    </form>
  );
}