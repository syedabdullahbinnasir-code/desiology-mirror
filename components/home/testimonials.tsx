'use client'

import { useEffect, useRef, useState } from 'react'
import { Star, Quote, BadgeCheck } from 'lucide-react'
import { reviews } from '@/lib/products'
import { cn } from '@/lib/utils'

export function Testimonials() {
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
    <section ref={sectionRef} className="py-20 bg-secondary/30 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className={cn(
          'text-center mb-12 transition-all duration-700',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        )}>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Loved by <span className="gradient-text">Thousands</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            See what our customers say about their Desiology experience
          </p>
        </div>

        {/* Stats Bar */}
        <div className={cn(
          'flex flex-wrap justify-center gap-8 mb-12 transition-all duration-700 delay-200',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        )}>
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 text-primary fill-primary" />
            <span className="font-semibold">4.9/5 Average Rating</span>
          </div>
          <div className="flex items-center gap-2">
            <BadgeCheck className="h-5 w-5 text-primary" />
            <span className="font-semibold">10,000+ Happy Customers</span>
          </div>
          <div className="flex items-center gap-2">
            <BadgeCheck className="h-5 w-5 text-primary" />
            <span className="font-semibold">98% Recommend Us</span>
          </div>
        </div>

        {/* Testimonials Marquee */}
        <div className="relative">
          {/* Gradient Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-secondary/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-secondary/80 to-transparent z-10 pointer-events-none" />

          {/* Scrolling Container */}
          <div className="flex gap-6 animate-marquee hover:[animation-play-state:paused]">
            {[...reviews, ...reviews].map((review, index) => (
              <TestimonialCard key={`${review.id}-${index}`} review={review} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ review }: { review: typeof reviews[0] }) {
  return (
    <div className="flex-shrink-0 w-[350px] glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
      <Quote className="h-8 w-8 text-primary/30 mb-4" />
      
      <p className="text-sm leading-relaxed mb-6 line-clamp-4">
        "{review.comment}"
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-sm font-semibold text-primary">
              {review.name.charAt(0)}
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="font-medium text-sm">{review.name}</p>
              {review.verified && (
                <BadgeCheck className="h-4 w-4 text-primary" />
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              {new Date(review.date).toLocaleDateString('en-PK', {
                month: 'short',
                year: 'numeric',
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={cn(
                'h-3.5 w-3.5',
                i < review.rating
                  ? 'text-primary fill-primary'
                  : 'text-muted-foreground'
              )}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
