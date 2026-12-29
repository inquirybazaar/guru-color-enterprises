"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";

import { PRODUCT_GROUPS, cleanPhone } from "@/components/ProductEnquiryForm";
import { submitEnquiry } from "@/lib/submitEnquiry";

const EMPTY = { name: "", phone: "", product: "", message: "" };

const labelCls = "block min-w-0 text-[12px] md:text-[16px] font-medium text-blue-100";

const field =
  "mt-1.5 h-12 w-full min-w-0 rounded-xl border border-white/20 bg-white px-3.5 text-[14px] md:text-[16px] text-[#20252b] outline-none transition placeholder:text-[#7d8796] focus:border-[#d6b65f] focus:ring-4 focus:ring-[#d6b65f]/30";

export default function HorizontalEnquiryForm() {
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

  return (
    <section
      id="quick-enquiry"
      aria-labelledby="quick-enquiry-title"
      className="relative bg-white"
    >
      <div className="mx-auto max-w-[1840px] px-5 pb-10 sm:px-[5%] sm:pb-12 lg:px-[5.5%] lg:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid gap-5 rounded-[20px] border border-[#d6b65f]/60 bg-gradient-to-br from-[#0a2e6e] via-[#0e3a8a] to-[#06204d] p-5 shadow-[0_16px_32px_-18px_rgba(30,80,180,0.55)] sm:p-7 xl:grid-cols-[230px_minmax(0,1fr)] xl:items-center xl:gap-8 2xl:grid-cols-[300px_minmax(0,1fr)] "
        >
          <div>
            <h2
              id="quick-enquiry-title"
              className="text-[24px] font-semibold leading-[1.15] text-white sm:text-[28px]"
            >
              Get a <span className="text-[#e6c778]">Quick Quote</span>
            </h2>

            <p className="mt-2 text-[13px] md:text-[15px] leading-relaxed text-blue-100/80">
              Tell us what you need and our team will call you back.
            </p>
          </div>

          {status === "sent" ? (
            <div
              role="status"
              className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border border-white/20 bg-white/10 px-5 py-4 text-white"
            >
              <CheckCircle2 size={26} className="shrink-0 text-[#e6c778]" />

              <p className="min-w-[200px] flex-1 text-[14px] leading-relaxed">
                Thank you. Your enquiry has been received and our team will
                contact you shortly.
              </p>

              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="text-[13px] font-semibold text-[#e6c778] underline underline-offset-4 transition hover:text-white"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="min-w-0">
              <div className="grid items-end gap-3.5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr_1.2fr_auto]">
                <label className={labelCls}>
                  Name
                  <input
                    required
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={set("name")}
                    placeholder="Your name"
                    className={field}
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
                    className={field}
                  />
                </label>

                <label className={labelCls}>
                  Product
                  <span className="relative block">
                    <select
                      required
                      value={form.product}
                      onChange={set("product")}
                      className={`${field} appearance-none truncate !pr-9 ${
                        form.product ? "" : "!text-[#7d8796]"
                      }`}
                    >
                      <option value="" disabled>
                        Select a product
                      </option>

                      {PRODUCT_GROUPS.map((g) => (
                        <optgroup
                          key={g.id}
                          label={g.label}
                          className="text-[#20252b]"
                        >
                          {g.items.map((p) => (
                            <option key={p.slug} value={p.name}>
                              {p.name}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>

                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute bottom-4 right-3 text-[#7d8796]"
                    />
                  </span>
                </label>

                <label className={labelCls}>
                  Message
                  <input
                    type="text"
                    value={form.message}
                    onChange={set("message")}
                    placeholder="Quantity, location..."
                    className={field}
                  />
                </label>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#FFCC2E] px-6 text-[14px] font-semibold text-[#0a2e6e] transition hover:bg-white disabled:opacity-60 sm:col-span-2 lg:col-span-1 lg:px-5"
                >
                  {status === "sending" ? "Sending..." : "Send Enquiry"}
                  <ArrowRight size={16} />
                </button>
              </div>

              {status === "error" && (
                <p
                  role="alert"
                  className="mt-3 text-[13px] font-medium text-[#ffd0d0]"
                >
                  {error}
                </p>
              )}
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
