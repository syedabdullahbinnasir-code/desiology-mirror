'use client'

import { useState } from 'react'
import { DollarSign, Zap, AlertCircle, Wrench } from 'lucide-react'
import { motion } from 'framer-motion'

interface Feature {
  icon: React.ReactNode
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: <DollarSign className="w-8 h-8" />,
    title: 'No Maintenance Costs',
    description: 'All equipment fully serviced and maintained. You pay only for rental—we handle everything else.',
  },
  {
    icon: <Wrench className="w-8 h-8" />,
    title: 'Certified Operators',
    description: 'Trained, experienced professionals with years of hands-on expertise in industrial lifting operations.',
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Zero Downtime',
    description: 'Reliable equipment with 24/7 support ensures your projects stay on schedule without delays.',
  },
  {
    icon: <AlertCircle className="w-8 h-8" />,
    title: 'Fully Serviced Fleet',
    description: 'Regular inspections and maintenance guarantee peak performance and maximum safety on every job.',
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-left mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-accent font-bold text-sm uppercase tracking-[0.3em] mb-4"
          >
            Efficiency & Trust
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black text-foreground tracking-tight leading-tight"
          >
            WHY PARTNER <br />
            <span className="text-foreground/40">WITH CRESCENT?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl text-foreground/60 max-w-2xl mt-6 font-medium leading-relaxed balance"
          >
            With Crescent Enterprises, there are no maintenance costs, no training required, and no downtime. Our certified operators and fully serviced cranes are ready when you are—delivering safe, reliable performance every time.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="glass rounded-2xl p-6 sm:p-10 transition-all duration-500 hover:bg-background/80 hover:premium-shadow border-white/5 flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
                  {feature.icon}
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight group-hover:text-accent transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base text-foreground/60 leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
