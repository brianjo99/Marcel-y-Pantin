import Navbar from "@/components/Navbar"
import HeroSection from "@/components/HeroSection"
import BrandSection from "@/components/BrandSection"
import MonthlyOffersSection from "@/components/MonthlyOffersSection"
import TransparencySection from "@/components/TransparencySection"
import InventorySection from "@/components/InventorySection"
import FinancingSection from "@/components/FinancingSection"
import TestimonialsSection from "@/components/TestimonialsSection"
import ContactSection from "@/components/ContactSection"
import FinalCTASection from "@/components/FinalCTASection"
import Footer from "@/components/Footer"

export default function HomePage() {
  return (
    <main className="bg-brand-black">
      <Navbar />
      <HeroSection />
      <BrandSection />
      <MonthlyOffersSection />
      <TransparencySection />
      <InventorySection />
      <FinancingSection />
      <TestimonialsSection />
      <ContactSection />
      <FinalCTASection />
      <Footer />
    </main>
  )
}
