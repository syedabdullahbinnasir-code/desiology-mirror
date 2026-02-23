'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export function CTABanner() {
  return (
    <section className="py-32 bg-background overflow-hidden relative border-t border-white/5">
      {/* Animated Background Layers */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-mesh opacity-20" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-12">
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black text-foreground leading-[0.9] tracking-tighter"
          >
            LIFTING YOUR <br />
            <span className="text-accent underline decoration-primary/20 decoration-4 sm:decoration-8 underline-offset-4 sm:underline-offset-8">NEXT PROJECT.</span>
          </motion.h2>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg sm:text-xl text-foreground/60 max-w-3xl mx-auto font-medium balance"
          >
            Discover how Crescent Enterprises can support your industrial operations with strength, strategy, and uncompromised safety.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8 w-full sm:w-auto px-4 sm:px-0"
          >
            <Button
              size="xl"
              className="w-full sm:w-auto"
              asChild
            >
              <Link href="#contact" className="flex items-center gap-3">
                BUILD WITH US <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:translate-x-2" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="w-full sm:w-auto"
              asChild
            >
              <Link href="tel:+924235882818">
                CONSULTATION
              </Link>
            </Button>
          </motion.div>

          {/* Trust Elements */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="pt-16 flex flex-wrap justify-center gap-12 opacity-30"
          >
            {['EST. 1929'].map((text, i) => (
              <div key={i} className="text-xs font-black tracking-[0.4em] text-foreground">{text}</div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
