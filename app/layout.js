import "./globals.css";
import { Barlow, Lora, Outfit } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Providers from "@/components/Providers";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import { company } from "@/lib/company";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-barlow",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-lora",
});

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

export const metadata = {
  metadataBase: new URL("https://titaniumdioxidesupplier.co"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Guruji Colours Enterprises | Titanium Dioxide, Resins, Stearates & Road Marking Materials",
    template: "%s | Guruji Colours Enterprises",
  },
  description:
    "Guruji Colours Enterprises – ISO-certified supplier since 1980 of rutile titanium dioxide, hydrocarbon resins, stearates, glass beads, thermoplastic road marking paint, road marking machines and 280+ industrial raw materials. New Delhi, India.",
  openGraph: {
    siteName: "Guruji Colours Enterprises",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0040a1",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${barlow.variable} ${lora.variable} ${outfit.variable}`}>
      <body>
        <Providers>
          <SmoothScroll>
            <TopBar />
            <Navbar />
            <main id="main">{children}</main>
            <Footer />
          </SmoothScroll>
          <FloatingContact />
        </Providers>
      </body>
    </html>
  );
}