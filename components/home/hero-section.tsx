'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Play, Sparkles, Users, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const stats = [
  { icon: Users, value: '10K+', label: 'Happy Customers' },
  { icon: Award, value: '1000+', label: 'Artisan Designs' },
  { icon: Sparkles, value: '100%', label: 'Handcrafted' },
]

export function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-background via-secondary/30 to-background">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl animate-spin-slow" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 pt-32 lg:pt-40 pb-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={cn(
            'space-y-8 transition-all duration-1000',
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-lg font-semibold text-primary">New Eid Collection</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold leading-tight">
                <span className="block">Handcrafted</span>
                <span className="block gradient-text">Luxury</span>
                <span className="block">Footwear</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
                Where tradition meets elegance. Premium handcrafted Khussas, Kolhapuris & more by skilled Pakistani artisans.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="group text-lg h-14 px-8">
                <Link href="/collections">
                  Shop Collection
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="group text-lg h-14 px-8 bg-transparent">
                <Link href="/about">
                  <Play className="mr-2 h-5 w-5" />
                  Our Story
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={cn(
                    'flex items-center gap-3 transition-all duration-700',
                    mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  )}
                  style={{ transitionDelay: `${(index + 1) * 200}ms` }}
                >
                  <div className="p-2 rounded-full bg-primary/10">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className={cn(
            'relative transition-all duration-1000 delay-300',
            mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          )}>
            <div className="relative aspect-[4/5] max-w-lg mx-auto">
              {/* Decorative Ring */}
              <div className="absolute inset-0 rounded-[3rem] border-2 border-primary/20 -rotate-6 scale-105" />

              {/* Main Image Container */}
              <div className="relative h-full rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 animate-float -rotate-6">
                <Image
                  src="/images/Anchal_beige.jpg"
                  alt="Premium handcrafted Khussa footwear"
                  fill
                  className="object-cover"
                  priority
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent" />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-4 glass rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold">A</div>
                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-xs font-bold">S</div>
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold">F</div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">4.9 Rating</p>
                    <p className="text-xs text-muted-foreground">10K+ Reviews</p>
                  </div>
                </div>
              </div>

              {/* Price Tag */}
              <div className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-3 shadow-xl">
                <p className="text-xs text-muted-foreground">Starting from</p>
                <p className="text-xl font-bold gradient-text">PKR 1,299</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-muted-foreground">Scroll to explore</span>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1">
          <div className="w-1.5 h-3 rounded-full bg-primary animate-pulse" />
        </div>
      </div>
    </section>
  )
}
