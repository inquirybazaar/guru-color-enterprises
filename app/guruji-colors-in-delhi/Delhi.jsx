import Areas from '@/components/delhi/Areas'
import ContactCta from '@/components/delhi/ContactCta'
import DeliveryPromise from '@/components/delhi/DeliveryPromise'
import Faqs from '@/components/delhi/Faqs'
import HeroLeadForm from '@/components/delhi/HeroLeadForm'
import HowItWorks from '@/components/delhi/HowItWorks'
import NearbyCities from '@/components/delhi/NearbyCities'
import PlanningTips from '@/components/delhi/PlanningTips'
import PriceList from '@/components/delhi/PriceList'
import Products from '@/components/delhi/Products'
import Projects from '@/components/delhi/Projects'
import Reviews from '@/components/delhi/Reviews'
import Stats from '@/components/delhi/Stats'
import PageHero from '@/components/ui/PageHero'
import WhyShopOwnersSwitch from '@/components/delhi/WhyShopOwnersSwitch'
import React from 'react'

export default function Delhi() {
  return (
    <>
      <PageHero
           eyebrow="Delhi"
           title="Our Products in Delhi"
           highlight="Us"
           description="Explore our wide range of retail display racks in Delhi, designed for shops, supermarkets, and commercial outlets. We provide durable product display racks and customized retail shelving solutions to meet your business needs."
           bannerImage="/about_banner_t.webp"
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
    </>
  )
}
