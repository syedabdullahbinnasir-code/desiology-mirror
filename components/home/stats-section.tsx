'use client'

import { useEffect, useRef, useState } from 'react'
import { Palette, Footprints, Handshake, Star } from 'lucide-react'
import { cn } from '@/lib/utils'

const stats = [
  {
    icon: Palette,
    end: 1000,
    suffix: '+',
    label: 'Unique Designs',
    description: 'Handcrafted patterns',
  },
  {
    icon: Footprints,
    end: 50000,
    suffix: '+',
    label: 'Happy Feet',
    description: 'Customers served',
  },
  {
    icon: Handshake,
    end: 100,
    suffix: '%',
    label: 'Handcrafted',
    description: 'Artisan made',
  },
  {
    icon: Star,
    end: 4.9,
    suffix: '',
    label: 'Average Rating',
    description: 'Customer reviews',
    isDecimal: true,
  },
]

function AnimatedCounter({ 
  end, 
  suffix, 
  isDecimal = false,
  isVisible 
}: { 
  end: number
  suffix: string
  isDecimal?: boolean
  isVisible: boolean 
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const steps = 60
    const increment = end / steps
    let current = 0
    const stepDuration = duration / steps

    const timer = setInterval(() => {
      current += increment
      if (current >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current))
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [end, isDecimal, isVisible])

  return (
    <span>
      {isDecimal ? count.toFixed(1) : count.toLocaleString()}
      {suffix}
    </span>
  )
}

export function StatsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-20 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={cn(
                'text-center transition-all duration-700',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="inline-flex p-4 rounded-2xl bg-primary/10 mb-4">
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                <AnimatedCounter
                  end={stat.end}
                  suffix={stat.suffix}
                  isDecimal={stat.isDecimal}
                  isVisible={isVisible}
                />
              </div>
              <h3 className="text-lg font-semibold mb-1">{stat.label}</h3>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
