import { useEffect } from "react"
import { DocumentLangSync } from "@/components/layout/DocumentLangSync"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { HeroSection } from "@/components/sections/HeroSection"
import { TestimonialsSection } from "@/components/sections/TestimonialsSection"
import { AboutSection } from "@/components/sections/AboutSection"
import { ServicesSection } from "@/components/sections/ServicesSection"
import { AreasSection } from "@/components/sections/AreasSection"
import { HowItWorksSection } from "@/components/sections/HowItWorksSection"
import { QuoteSection } from "@/components/sections/QuoteSection"
import { HERO_SLIDE_SRCS } from "@/data/heroImages"
import { SERVICE_TAB_BANNER_SRCS } from "@/data/serviceTabBanners"
import { publicAsset } from "@/lib/publicAsset"

function App() {
  useEffect(() => {
    const urls = [
      ...HERO_SLIDE_SRCS,
      ...SERVICE_TAB_BANNER_SRCS,
      publicAsset("images/areas-regional.webp"),
    ]
    urls.forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [])

  return (
    <>
      <DocumentLangSync />
      <Header />
      <main id="top">
        <HeroSection />
        <ServicesSection />
        <TestimonialsSection />
        <AboutSection />
        <HowItWorksSection />
        <AreasSection />
        <QuoteSection />
      </main>
      <Footer />
    </>
  )
}

export default App
