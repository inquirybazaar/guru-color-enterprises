"use client";

import { useEffect } from "react";

const TRACKING_API_URL = "https://brandbnalo.com/api/tracking/create";
const SUPPLIER_TOKEN = "6a36322b7d11e405b8330ea1";

export function trackClick(eventType) {
  const payload = {
    productId: "N/A",
    supplierToken: SUPPLIER_TOKEN,
    eventType,
    source: window.location.hostname + window.location.pathname,
  };

  fetch(TRACKING_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch((error) => console.error("Tracking Error:", error));
}

function handleClick(event) {
  if (!(event.target instanceof Element)) return;

  const button = event.target.closest(".track-call, .track-whatsapp");
  if (!button) return;

  if (button.classList.contains("track-call")) {
    trackClick("call_click");
  } else if (button.classList.contains("track-whatsapp")) {
    trackClick("whatsapp_click");
  }
}

// One shared document listener, however many components use the hook.
let activeUsers = 0;

export function useClickTracking() {
  useEffect(() => {
    if (activeUsers === 0) document.addEventListener("click", handleClick);
    activeUsers += 1;

    return () => {
      activeUsers -= 1;
      if (activeUsers === 0) document.removeEventListener("click", handleClick);
    };
  }, []);
}