import { AnnouncementBar } from '@/components/announcement-bar'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/home/hero-section'
import { BentoCategories } from '@/components/home/bento-categories'
import { FeaturedProducts } from '@/components/home/featured-products'
import { StatsSection } from '@/components/home/stats-section'
import { HowItWorks } from '@/components/home/how-it-works'
import { Testimonials } from '@/components/home/testimonials'
import { USPsSection } from '@/components/home/usps-section'
import { CTASection } from '@/components/home/cta-section'

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <BentoCategories />
        <FeaturedProducts />
        <StatsSection />
        <HowItWorks />
        <Testimonials />
        <USPsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
