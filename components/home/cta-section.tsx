'use client'

import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-accent/90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-background/20 via-transparent to-transparent" />
      
      {/* Decorative Elements */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-background/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-background/10 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center text-primary-foreground">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/20 backdrop-blur-sm mb-6">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Handcrafted with Love</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight">
            Step Into
            <br />
            <span className="text-background">Tradition</span>
          </h2>
          
          <p className="text-lg md:text-xl mb-10 text-primary-foreground/80 max-w-xl mx-auto leading-relaxed">
            Discover the art of handcrafted excellence. Each pair tells a story of centuries-old craftsmanship.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="group text-lg h-14 px-8"
            >
              <Link href="/collections">
                Shop Collection
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="text-lg h-14 px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground bg-transparent"
            >
              <Link href="/about">
                Our Story
              </Link>
            </Button>
          </div>

          <p className="mt-8 text-sm text-primary-foreground/60">
            Free shipping across Pakistan • COD Available
          </p>
        </div>
      </div>
    </section>
  )
}
