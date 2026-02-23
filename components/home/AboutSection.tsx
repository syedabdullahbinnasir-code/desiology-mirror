'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const section = document.getElementById('about-section')
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [isVisible])

  return (
    <section id="about-section" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Content Area */}
          <div className="space-y-12">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-accent font-bold text-sm uppercase tracking-[0.3em]"
              >
                Our Legacy
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl sm:text-6xl lg:text-7xl font-black text-foreground tracking-tighter leading-[0.9]"
              >
                DEFIANT <br />
                <span className="text-foreground/40 line-through decoration-accent/50 text-3xl sm:text-5xl lg:text-6xl">LIMITS</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg sm:text-xl text-foreground/60 leading-relaxed font-medium pt-4"
              >
                Founded in 1929, Crescent Enterprises has built a strong reputation through decades of dedication and hard work. Today, we are proud to be trusted vendors for major corporate clients.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="p-6 rounded-2xl border border-accent/20 bg-accent/5 flex items-start gap-4"
            >
              <div className="w-1.5 h-full bg-accent rounded-full self-stretch" />
              <p className="text-sm text-foreground/70 italic">
                "We understand that downtime costs money—our fully serviced equipment ensures your operations run smoothly."
              </p>
            </motion.div>
          </div>

          {/* Visual Area */}
          <div className="relative group">
            <div className="absolute inset-x-0 -bottom-10 h-1/2 bg-mesh opacity-20 blur-3xl rounded-full -z-10 group-hover:opacity-40 transition-opacity duration-700" />
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5">
              <div className="absolute inset-0 bg-secondary/80 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-accent font-black text-6xl sm:text-8xl mb-4 opacity-20">EST.</div>
                  <div className="text-white font-black text-7xl sm:text-9xl leading-none tracking-tighter">1929</div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
