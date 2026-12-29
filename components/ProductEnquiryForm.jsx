"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, Send } from "lucide-react";

import { categories, products } from "@/lib/products";
import { submitEnquiry } from "@/lib/submitEnquiry";

const EMPTY = { name: "", phone: "", product: "", message: "" };

export const PRODUCT_GROUPS = categories
  .map((c) => ({
    id: c.id,
    label: c.label,
    items: products.filter((p) => p.category === c.id),
  }))
  .filter((g) => g.items.length > 0);

const labelCls = "block text-[12px] font-medium text-[#555555]";

const field =
  "mt-1.5 w-full rounded-xl border border-[#e8e8e3] bg-[#f8f8f6] px-3.5 text-[13px] text-[#20252b] outline-none transition-all placeholder:text-[#999999] focus:border-[#bba36a] focus:bg-white focus:ring-2 focus:ring-[#d6b65f]/15";

// Digits only; a pasted +91 prefix is dropped so the number stays 10 digits.
export const cleanPhone = (value) => {
  let digits = value.replace(/\D/g, "");
  if (digits.length > 10) digits = digits.replace(/^(91|0)/, "");
  return digits.slice(0, 10);
};

export default function ProductEnquiryForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const set = (key) => (e) => {
    const value =
      key === "phone" ? cleanPhone(e.target.value) : e.target.value;

    setForm((f) => ({ ...f, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    setError("");

    try {
      await submitEnquiry(form);
      setForm(EMPTY);
      setStatus("sent");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div
        role="status"
        className="flex flex-col items-center rounded-[20px] border border-[#e5e5df] bg-white px-5 py-10 text-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f5f1e7] text-[#9c7a32]">
          <CheckCircle2 size={28} strokeWidth={1.6} />
        </span>

        <h3 className="outfit mt-4 text-[20px] font-medium text-[#20252b]">
          Thank you
        </h3>

        <p className="mt-2 text-[13px] leading-[1.7] text-[#747474]">
          Your enquiry has been received. Our team will contact you shortly.
        </p>

        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-[13px] font-semibold text-[#70551e] underline underline-offset-4 transition hover:text-[#0040a1]"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[20px] border border-[#e5e5df] bg-white p-5"
    >
      <div className="border-b border-[#eeeeea] pb-3.5">
        <h3 className="outfit text-[19px] font-medium leading-tight text-[#20252b]">
          Request a Quote
        </h3>

        <p className="mt-1 text-[12px] leading-relaxed text-[#888888]">
          Share your requirement with our team.
        </p>
      </div>

      <div className="mt-3.5 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
        <label className={labelCls}>
          Name
          <input
            required
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={set("name")}
            placeholder="Your name"
            className={`${field} h-11`}
          />
        </label>

        <label className={labelCls}>
          Phone
          <input
            required
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit phone number"
            value={form.phone}
            onChange={set("phone")}
            placeholder="10-digit number"
            className={`${field} h-11`}
          />
        </label>

        <label className={`${labelCls} sm:col-span-2 xl:col-span-1`}>
          Product
          <span className="relative block">
            <select
              required
              value={form.product}
              onChange={set("product")}
              className={`${field} h-11 appearance-none truncate !pr-9 ${
                form.product ? "" : "!text-[#999999]"
              }`}
            >
              <option value="" disabled>
                Select a product
              </option>

              {PRODUCT_GROUPS.map((g) => (
                <optgroup key={g.id} label={g.label} className="text-[#20252b]">
                  {g.items.map((p) => (
                    <option key={p.slug} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>

            <ChevronDown
              size={15}
              className="pointer-events-none absolute bottom-[14px] right-3 text-[#888888]"
            />
          </span>
        </label>

        <label className={`${labelCls} sm:col-span-2 xl:col-span-1`}>
          Message
          <textarea
            rows={3}
            value={form.message}
            onChange={set("message")}
            placeholder="Quantity, delivery location..."
            className={`${field} block resize-none py-2.5`}
          />
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-3 text-[12px] font-medium text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#FFCC2E] text-[13px] font-semibold text-[#20252b] transition hover:bg-[#20252b] hover:text-white disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send Enquiry"}
        <Send size={15} strokeWidth={1.8} />
      </button>
    </form>
  );
}
