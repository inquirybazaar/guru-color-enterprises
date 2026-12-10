"use client";
import { usePathname } from "next/navigation";
import { ReactLenis } from "lenis/react";

export default function SmoothScroll({ children }) {
  // The admin panel scrolls inside its own container, so Lenis must not hijack the wheel there.
  const inAdmin = (usePathname() || "").startsWith("/admin");

  return (
    <ReactLenis
      root
      options={{
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: !inAdmin,
        anchors: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
