'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Magnetic from '@/components/ui/magnetic'
import { SplitText } from '@/components/ui/split-text'

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-[90vh] w-full overflow-hidden bg-background flex items-center justify-center pt-20" id="home">
      {/* Dynamic Background Layer */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-mesh opacity-40" />
        <div className="absolute inset-0 bg-noise opacity-[0.03] mix-blend-overlay" />

        {/* Animated Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] right-[-5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-accent/20 rounded-full blur-[80px] md:blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            x: [0, -30, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] left-[-5%] w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-primary/10 rounded-full blur-[60px] md:blur-[100px]"
        />

        {/* Crane Lattice Pattern */}
        <div className="absolute inset-0 z-0 opacity-[0.12] pointer-events-none overflow-hidden text-accent">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <pattern id="crane-lattice" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 0 0 L 20 20 M 20 0 L 0 20 M 0 10 L 20 10 M 10 0 L 10 20" fill="none" stroke="currentColor" strokeWidth="0.15" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#crane-lattice)" />
          </svg>
          {/* Abstract Crane Jib Lines */}
          <motion.div
            initial={{ rotate: -15, x: '-20%', y: '10%' }}
            animate={{ x: ['-20%', '-18%', '-20%'], y: ['10%', '11%', '10%'] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 right-0 w-[150%] h-[3px] bg-accent/40 origin-right transform -rotate-[25deg]"
          />
          <motion.div
            initial={{ rotate: -15, x: '-20%', y: '40%' }}
            animate={{ x: ['-20%', '-17%', '-20%'], y: ['40%', '42%', '40%'] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-0 right-0 w-[150%] h-[2px] bg-accent/30 origin-right transform -rotate-[25deg]"
          />
          {/* Vertical Support Lines */}
          <div className="absolute left-[20%] top-0 bottom-0 w-[1.5px] bg-accent/20" />
          <div className="absolute left-[20.5%] top-0 bottom-0 w-[6px] bg-accent/30" />
          <div className="absolute left-[80%] top-0 bottom-0 w-[1.5px] bg-accent/20" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold tracking-wider uppercase mb-8 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Industry Leaders Since 1929
          </motion.div>

          {/* Main Heading */}
          <div className="space-y-6 max-w-5xl">
            <div className="space-y-2 sm:space-y-4">
              <SplitText
                text="TURNING LOADS"
                className="text-4xl sm:text-6xl lg:text-7xl font-black text-foreground leading-none tracking-tighter justify-center px-4"
              />
              <SplitText
                text="INTO LANDMARKS"
                className="text-4xl sm:text-6xl lg:text-7xl font-black text-accent leading-none tracking-tighter justify-center underline decoration-primary/20 decoration-4 md:decoration-8 underline-offset-4 md:underline-offset-8 px-4"
                delay={0.3}
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg sm:text-xl text-foreground/60 max-w-2xl mx-auto font-medium balance"
            >
              Supporting your operations with strength, strategy, and uncompromised safety standards.
            </motion.p>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mt-8 md:mt-12 w-full sm:w-auto"
          >
            <Magnetic strength={0.3}>
              <div className="w-full sm:w-auto">
                <Button
                  size="xl"
                  className="w-full"
                  asChild
                >
                  <Link href="#contact">
                    Start a Project
                  </Link>
                </Button>
              </div>
            </Magnetic>
            <Magnetic strength={0.2}>
              <div className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="xl"
                  className="w-full"
                  asChild
                >
                  <Link href="#gallery" className="flex items-center gap-2">
                    Our Fleet <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
              </div>
            </Magnetic>
          </motion.div>

        </div>
      </div>

      {/* Modern Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 48, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/4 bg-accent"
          />
        </div>
      </motion.div>
    </section>
  )
}
