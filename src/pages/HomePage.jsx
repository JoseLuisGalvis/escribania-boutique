import HeroSection      from '@/components/sections/HeroSection'
import ServicesSection   from '@/components/sections/ServicesSection'
import HistoriaSection   from '@/components/sections/HistoriaSection'
import PilaresSection    from '@/components/sections/PilaresSection'
import LegadoSection     from '@/components/sections/LegadoSection'
import TestimoniosSection from '@/components/sections/TestimoniosSection'
import TurnosSection     from '@/components/sections/TurnosSection'
import ContactoSection   from '@/components/sections/ContactoSection'

/**
 * HomePage — Composes all landing page sections in order.
 * Follows Open/Closed: add or reorder sections here without touching sections themselves.
 * Follows Single Responsibility: this page only knows WHICH sections exist and their order.
 */
function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <HistoriaSection />
      <PilaresSection />
      <LegadoSection />
      <TestimoniosSection />
      <TurnosSection />
      <ContactoSection />
    </>
  )
}

export default HomePage
