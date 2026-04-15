import { HeroSection } from '@/components/sections/hero-section'
import { SolutionsSection } from '@/components/sections/solutions-section'
import { ServicesSection } from '@/components/sections/services-section'
import { TailoredSection } from '@/components/sections/tailored-section'
import { BenefitsSection } from '@/components/sections/benefits-section'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import { CtaBanner } from '@/components/sections/cta-banner'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SolutionsSection />
      <ServicesSection />
      <TailoredSection />
      <BenefitsSection />
      <TestimonialsSection />
      <CtaBanner />
    </>
  )
}
