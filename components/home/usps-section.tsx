'use client'

import { useEffect, useRef, useState } from 'react'
import { Hammer, Gem, Footprints, Truck, RefreshCw, Shield } from 'lucide-react'
import { cn } from '@/lib/utils'

const usps = [
  {
    icon: Hammer,
    title: 'Authentic Craftsmanship',
    description: 'Each piece handmade by master artisans with generations of expertise',
  },
  {
    icon: Gem,
    title: 'Premium Materials',
    description: 'Genuine leather, intricate embroidery, and quality embellishments',
  },
  {
    icon: Footprints,
    title: 'Comfortable Fit',
    description: 'Extra padded soles, non-slip design, and ergonomic construction',
  },
  {
    icon: Truck,
    title: 'Free Delivery',
    description: 'Complimentary shipping across Pakistan on all orders',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    description: '7-day hassle-free return policy for unused products',
  },
  {
    icon: Shield,
    title: 'Quality Assured',
    description: 'Every pair undergoes rigorous quality checks before dispatch',
  },
]

export function USPsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className={cn(
          'text-center mb-16 transition-all duration-700',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        )}>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Why Choose <span className="gradient-text">Desiology</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Experience the perfect blend of tradition, quality, and comfort
          </p>
        </div>

        {/* USP Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
          {usps.map((usp, index) => (
            <div
              key={usp.title}
              className={cn(
                'group p-6 rounded-2xl border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="p-3 rounded-xl bg-primary/10 w-fit mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <usp.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                {usp.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {usp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
