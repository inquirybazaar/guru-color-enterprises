import PageHero from "@/components/ui/PageHero";
import Products from "@/components/delhi/Products";
import HeroLeadForm from "@/components/delhi/HeroLeadForm";
import Stats from "@/components/delhi/Stats";
import WhyBuyFromUs from "@/components/delhi/WhyBuyFromUs";
import Areas from "@/components/delhi/Areas";
import PriceList from "@/components/delhi/PriceList";
import OrderAssurance from "@/components/delhi/OrderAssurance";
import HowItWorks from "@/components/delhi/HowItWorks";
import Industries from "@/components/delhi/Industries";
import BuyingTips from "@/components/delhi/BuyingTips";
import Testimonials from "@/components/Testimonials";
import Faqs from "@/components/delhi/Faqs";
import ContactCta from "@/components/delhi/ContactCta";
import NearbyCities from "@/components/delhi/NearbyCities";

export default function Delhi() {
  return (
    <>
      <PageHero
<<<<<<< ours
           eyebrow="Delhi"
           title="Our Products"
           highlight="in Delhi"
           description="Explore our wide range of retail display racks in Delhi, designed for shops, supermarkets, and commercial outlets. We provide durable product display racks and customized retail shelving solutions to meet your business needs."
           bannerImage="/images/hero_1.webp"
         />
     <Products/>
    <HeroLeadForm/>
    <Stats/>
    <WhyShopOwnersSwitch/>
     <Areas/>
     
     {/* <PopularRacks/> */}
     <PriceList/>
     <DeliveryPromise/>
     <HowItWorks/>
     <Projects/>
     <PlanningTips/>
     <Reviews/>
     <Faqs/>
     <ContactCta/>
     <NearbyCities/>
=======
        title="Titanium Dioxide Supplier in"
        highlight="Delhi"
        description="Rutile and anatase TiO₂, pigments and dyes for paint, plastic and ink makers, from Adarsh Nagar."
        bannerImage="/about_banner_t.webp"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Delhi" }]}
      />
      <Products />
      <Stats />
      <HeroLeadForm />
      <WhyBuyFromUs />
      <Industries />
      <PriceList />
      <Areas />
      <OrderAssurance />
      <HowItWorks />
      <BuyingTips />
      <Testimonials />
      <Faqs />
      <ContactCta />
      <NearbyCities />
>>>>>>> theirs
    </>
  );
}
