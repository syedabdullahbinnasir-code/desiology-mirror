'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Sparkles, Crown, Star } from 'lucide-react'
import { cn } from '@/lib/utils'

const bentoItems = [
  {
    title: 'Eid Special',
    subtitle: 'Limited Collection',
    href: '/collections?tag=festive',
    image: '/images/Anchal_beige.jpg',
    size: 'large',
    badge: 'New',
  },
  {
    title: 'Premium Khussas',
    subtitle: 'Handcrafted Excellence',
    href: '/collections/khussa',
    image: '/images/KhussaB2.jpg',
    size: 'medium-h',
  },
  {
    title: 'New Arrivals',
    subtitle: 'Fresh Designs',
    href: '/collections/new',
    image: '/images/Maahi.jpg',
    size: 'medium-v',
    badge: 'Hot',
  },
  {
    title: 'Kolhapuris',
    subtitle: 'Traditional Elegance',
    href: '/collections/kolhapuri',
    image: '/images/Chashni_Red.jpg',
    size: 'small',
  },
  {
    title: 'Sandals',
    subtitle: 'Premium Leather',
    href: '/collections/sandal',
    image: '/images/SandalW2.jpg',
    size: 'small',
  },
  {
    title: 'Sliders',
    subtitle: 'Everyday Comfort',
    href: '/collections/sliders',
    image: '/images/Slider1.jpg',
    icon: Sparkles,
    size: 'small',
  },
]

export function BentoCategories() {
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
          'text-center mb-12 transition-all duration-700',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        )}>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Shop by <span className="gradient-text">Category</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our curated collections of handcrafted footwear, each piece reflecting centuries of Pakistani craftsmanship
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px] md:auto-rows-[200px]">
          {bentoItems.map((item, index) => (
            <Link
              key={item.title}
              href={item.href}
              className={cn(
                'group relative rounded-2xl overflow-hidden transition-all duration-500',
                item.size === 'large' && 'col-span-2 row-span-2',
                item.size === 'medium-h' && 'col-span-2 row-span-1',
                item.size === 'medium-v' && 'col-span-1 row-span-2',
                item.size === 'small' && 'col-span-1 row-span-1',
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Background */}
              {item.image ? (
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent group-hover:from-foreground/90 transition-all duration-300" />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                {item.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                    {item.badge}
                  </span>
                )}

                {item.icon && (
                  <div className="mb-3 p-3 rounded-full bg-primary/20 w-fit backdrop-blur-sm">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                )}

                <h3 className="text-lg md:text-xl font-semibold text-background mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-background/70">
                  {item.subtitle}
                </p>

                {/* Arrow */}
                <div className="absolute top-4 right-4 p-2 rounded-full bg-background/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  <ArrowUpRight className="h-5 w-5 text-background" />
                </div>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
