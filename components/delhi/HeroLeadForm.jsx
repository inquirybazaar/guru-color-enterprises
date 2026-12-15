"use client";

import { useState } from "react";
import axios from "axios";
import { Check } from "lucide-react";
import { handleWhatsappClick, DEFAULT_SUPPLIER_TOKEN } from "@/lib/track";
import { company, whatsappLink } from "@/lib/company";
import { categories } from "@/lib/products";
import SectionHeader from "./SectionHeader";

const points = [
  "Grade recommendation matched to your application",
  "SDS and COA with every order",
  "25 kg industrial packing, dispatched across India",
  "GST invoice on every order",
];

// [id, label, type]  (id doubles as the state key)
const fields = [
  ["name", "Name", "text"],
  [
    "phone",
    "Mobile / WhatsApp number",
    "tel",
  ],
  ["area", "Company / area in Delhi", "text"],
  ["quantity", "Monthly quantity (kg)", "text"],
];

const initialFormData = { name: "", phone: "", area: "", quantity: "", product: "" };
const REQUIRED = ["name", "phone", "product"];

const validateField = (name, value) => {
  const v = value.trim();
  switch (name) {
    case "name":
      if (!v) return "Please enter your name.";
      if (v.length < 2) return "Name is too short.";
      return "";
    case "phone":
      if (!v) return "Please enter your phone number.";
      if (!/^\d+$/.test(v)) return "Use digits only.";
      if (v.length !== 10) return "Phone number must be exactly 10 digits.";
      if (!/^[6-9]/.test(v)) return "Mobile number must start with 6, 7, 8 or 9.";
      return "";
    case "product":
      return v ? "" : "Please select the product you need.";
    default:
      return "";
  }
};

const inputClass =
  "min-h-[46px] w-full rounded-lg border border-[#cfdcee] bg-white px-3 text-[15px] font-normal text-[#102044] outline-none transition focus:border-[#0040a1] focus:ring-4 focus:ring-[#0040a1]/10";

export default function HeroLeadForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === "phone") value = value.replace(/\D/g, "").slice(0, 10);
    if (name === "quantity") value = value.replace(/[^\d,.\s-]/g, "");
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const validateAll = () => {
    const newErrors = {};
    REQUIRED.forEach((field) => {
      const msg = validateField(field, formData[field]);
      if (msg) newErrors[field] = msg;
    });
    setErrors(newErrors);
    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) document.getElementById(firstInvalid)?.focus();
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    setLoading(true);
    setStatus("");

    const name = formData.name.trim();
    const phone = formData.phone;
    const area = formData.area.trim();
    const quantity = formData.quantity.trim();
    const { product } = formData;

    try {
      const payload = {
        platform: window.location.hostname + window.location.pathname,
        platformEmail: company.email,
        supplierToken: DEFAULT_SUPPLIER_TOKEN,
        name,
        phone,
        email: "N/A", // this form has no email field
        place: area || "N/A",
        product,
        message: `Delhi enquiry\nMonthly quantity: ${quantity ? `${quantity} kg` : "N/A"}`,
      };

      const { data } = await axios.post("https://brandbnalo.com/api/form/add", payload);

      if (!data?.success) {
        setStatus("Could not send your enquiry. Please try again.");
        return;
      }

      const waUrl = whatsappLink(
        `Hi, I am ${name}.\n\nProduct: ${product}\nCompany / area: ${area || "N/A"}\nMonthly quantity: ${
          quantity ? `${quantity} kg` : "N/A"
        }\n\nPlease share the grade recommendation and quote.\n\nContact: ${phone}`
      );

      setWhatsappUrl(waUrl);
      setSubmitted(true);
      setFormData(initialFormData);
      setErrors({});
      setTimeout(() => window.open(waUrl, "_blank", "noopener,noreferrer"), 1000);
    } catch (error) {
      console.error("Enquiry submission failed:", error);
      setStatus("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="delhi-quote" className="scroll-mt-28 bg-[#f2f6ff] py-16 lg:py-20">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <SectionHeader title="Titanium Dioxide & Pigment Supplier in Delhi">
            {company.name} supplies rutile and anatase titanium dioxide, pigment powders, carbon black, oxides and dyes to
            manufacturers across Delhi NCR from our base in Adarsh Nagar, New Delhi. Tell us what you need and we send a
            grade recommendation and quote.
          </SectionHeader>
          <ul className="grid w-full gap-x-6 gap-y-3 text-[16px] text-[#102044] sm:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex gap-2.5">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#08732b]" strokeWidth={3} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        {submitted ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center gap-3 rounded-2xl border border-[#dbe6f5] border-t-4 border-t-[#0040a1] bg-white p-6 text-center shadow-glass">
            <span aria-hidden="true" className="text-5xl text-green-600">✓</span>
            <h3 className="font-serif text-[24px] font-semibold text-[#102044]">Thank you</h3>
            <p className="text-sm text-[#52627e]">Your enquiry has been received. Our team will call you back shortly.</p>
            <a
              href={whatsappUrl}
              onClick={() => handleWhatsappClick({ source: "Delhi page" })}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-green-600 px-6 font-semibold text-white"
            >
              Continue on WhatsApp
            </a>
            <button type="button" onClick={() => setSubmitted(false)} className="min-h-[44px] px-4 text-sm font-semibold text-[#0040a1] underline">
              Send another enquiry
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-4 rounded-2xl border border-[#dbe6f5] border-t-4 border-t-[#0040a1] bg-white p-6 shadow-glass sm:p-8"
          >
            <div>
              <h3 className="font-serif text-[24px] font-semibold text-[#102044]">Request a quote</h3>
              <p className="mt-1 text-sm text-[#52627e]">Takes about 30 seconds.</p>
            </div>

            {fields.map(([id, label, type]) => (
              <label key={id} htmlFor={id} className="flex flex-col gap-1.5 text-sm font-semibold text-[#18315b]">
                <span>
                  {label}
                  {REQUIRED.includes(id) && <span className="text-red-500"> *</span>}
                </span>
                <input
                  id={id}
                  name={id}
                  type={type}
                  value={formData[id]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  autoComplete={id === "name" ? "name" : id === "phone" ? "tel" : id === "area" ? "organization" : undefined}
                  inputMode={id === "phone" || id === "quantity" ? "numeric" : undefined}
                  maxLength={id === "phone" ? 10 : undefined}
                  aria-invalid={!!errors[id]}
                  aria-describedby={errors[id] ? `${id}-error` : undefined}
                  className={`${inputClass} ${errors[id] ? "!border-red-500" : ""}`}
                />
                {errors[id] && (
                  <span id={`${id}-error`} role="alert" className="text-sm font-medium text-red-600">{errors[id]}</span>
                )}
              </label>
            ))}

            <label htmlFor="product" className="flex flex-col gap-1.5 text-sm font-semibold text-[#18315b]">
              <span>Product needed <span className="text-red-500">*</span></span>
              <select
                id="product"
                name="product"
                value={formData.product}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!errors.product}
                aria-describedby={errors.product ? "product-error" : undefined}
                className={`${inputClass} ${errors.product ? "!border-red-500" : ""}`}
              >
                <option value="" disabled>Select a product category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.label}>{c.label}</option>
                ))}
                <option value="Other raw material">Other raw material</option>
              </select>
              {errors.product && (
                <span id="product-error" role="alert" className="text-sm font-medium text-red-600">{errors.product}</span>
              )}
            </label>

            {status && <p role="alert" className="text-center text-[15px] font-semibold text-red-600">{status}</p>}

            <button type="submit" disabled={loading} className="btn-primary justify-center disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? "Sending..." : "Get my quote"}
            </button>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleWhatsappClick({ source: "Delhi page" })}
              className="text-center text-sm font-semibold text-[#0040a1] underline underline-offset-2"
            >
              Prefer WhatsApp? Chat with us
            </a>
          </form>
        )}
      </div>
    </section>
  );
}
