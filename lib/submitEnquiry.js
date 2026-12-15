import { company } from "@/lib/company";
import { DEFAULT_SUPPLIER_TOKEN } from "@/lib/track";

const ENDPOINT = "https://brandbnalo.com/api/form/add";
const PLATFORM = "Guruji Colours Enterprises";

export const PHONE_ERROR = "Enter a valid 10-digit phone number";
export const GENERIC_ERROR = "Something went wrong. Please try again.";

// Throws on non-2xx, or when the API answers { success: false }.
export async function postJson(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  const data = await res.json().catch(() => null);
  if (data && data.success === false) throw new Error("Request rejected by API");
  return data;
}

export const isValidPhone = (phone) => /^\d{10}$/.test(phone || "");

// company / quantity are optional extras; they are appended to the message.
export async function submitEnquiry({ name, phone, email, product, message, place, company: companyName, quantity }) {
  const webisteUrl = window.location.hostname + window.location.pathname;

  const fullMessage = [
    (message || "").trim(),
    companyName && companyName.trim() && `Company: ${companyName.trim()}`,
    quantity && quantity.trim() && `Quantity: ${quantity.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  const payload = {
    platform: webisteUrl || PLATFORM,
    supplierToken: DEFAULT_SUPPLIER_TOKEN,
    platformEmail: company.email,
    name: (name || "").trim(),
    phone: (phone || "").trim(),
    email: (email || "").trim() || "N/A",
    product: (product || "").trim(),
    message: fullMessage || "N/A",
    place: (place || "").trim() || "N/A",
  };

  if (!isValidPhone(payload.phone)) throw new Error(PHONE_ERROR);

  try {
    return await postJson(ENDPOINT, payload);
  } catch (err) {
    console.error(err);
    throw new Error(GENERIC_ERROR);
  }
}