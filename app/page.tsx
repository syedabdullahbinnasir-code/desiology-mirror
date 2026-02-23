import dynamic from 'next/dynamic'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/home/HeroSection'

const AboutSection = dynamic(() => import('@/components/home/AboutSection').then(mod => mod.AboutSection))
const ServicesSection = dynamic(() => import('@/components/home/ServicesSection').then(mod => mod.ServicesSection))
const GallerySection = dynamic(() => import('@/components/home/GallerySection').then(mod => mod.GallerySection))
const WhyChooseUs = dynamic(() => import('@/components/home/WhyChooseUs').then(mod => mod.WhyChooseUs))
const SafetySection = dynamic(() => import('@/components/home/SafetySection').then(mod => mod.SafetySection))
const CTABanner = dynamic(() => import('@/components/home/CTABanner').then(mod => mod.CTABanner))

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <GallerySection />
      <WhyChooseUs />
      <SafetySection />
      <CTABanner />
      <Footer />
    </main>
  )
}
