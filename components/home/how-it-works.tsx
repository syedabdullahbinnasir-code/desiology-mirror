'use client'

import { useEffect, useRef, useState } from 'react'
import { Search, MousePointer, ShoppingCart, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

const steps = [
  {
    icon: Search,
    title: 'Browse',
    description: 'Explore our curated collection of handcrafted footwear',
  },
  {
    icon: MousePointer,
    title: 'Select',
    description: 'Choose your size, style & design from our range',
  },
  {
    icon: ShoppingCart,
    title: 'Order',
    description: 'Secure checkout with COD available across Pakistan',
  },
  {
    icon: Heart,
    title: 'Enjoy',
    description: 'Receive your handcrafted footwear at your doorstep',
  },
]

export function HowItWorks() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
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
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Simple steps to get your perfect pair of handcrafted footwear
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className={cn(
                  'relative text-center transition-all duration-700',
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                )}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Step Number */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                  {index + 1}
                </div>

                {/* Icon Card */}
                <div className="glass rounded-2xl p-8 mb-4 mx-auto w-fit transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <div className="p-4 rounded-full bg-primary/10 inline-block">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
