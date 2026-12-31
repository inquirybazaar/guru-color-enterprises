import Hero from "@/components/Hero";
import About from "@/components/About";
import WhyChoose from "@/components/WhyChoose";
import Industries from "@/components/Industries";
import Faq from "@/components/Faq";
import VideoReveal from "@/components/VideoReveal";
import Carousel from "@/components/Carousel";
import FeaturedProduct from "@/components/FeaturedProduct";
import CategoriesP from "@/components/CategoriesP";
import HorizontalEnquiryForm from "@/components/HorizontalEnquiryForm";
import CTA from "@/components/CTA";
import Testimonials from "@/components/Testimonials";
import HowWeWork from "@/components/HowWeWork";
import Products from "@/components/Products";
import ContactUs from "@/components/ContatUs";
import Certificates from "@/components/Certificates";

export const metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="relative overflow-x-clip">
      <Hero />
      <FeaturedProduct />
      <Carousel />
      <About />
      <CategoriesP />
      <HorizontalEnquiryForm />
      <HowWeWork />
      <CTA />
      <WhyChoose />
      <Products />
      <Industries />
      {/* <Certificates/> */}
      <VideoReveal />
      <Testimonials />
      <Faq />
      <ContactUs />
    </main>
  );
}
