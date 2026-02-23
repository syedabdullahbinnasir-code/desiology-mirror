'use client'

import { useState } from 'react'
import { Construction, Zap, Truck, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { SplitText } from '@/components/ui/split-text'

interface Service {
  icon: React.ReactNode
  title: string
  description: string
}

const services: Service[] = [
  {
    icon: <Construction className="w-12 h-12" />,
    title: 'Crane Rental',
    description: 'As an industry-leading crane hire company, we offer a diverse fleet of cranes ranging from 5t to 250t in lifting capacity. No matter the size of your project, we have the right crane to meet your needs.',
  },
  {
    icon: <Zap className="w-12 h-12" />,
    title: 'Scissor Lifts',
    description: 'We offer a versatile fleet of scissor lifts to handle jobs of all sizes. With working heights ranging from low-level indoor tasks to large-scale outdoor projects, we have the right scissorlift to get you safely and efficiently where you need to be.',
  },
  {
    icon: <Truck className="w-12 h-12" />,
    title: 'Heavy Transport',
    description: 'We provide reliable and efficient transport solutions for heavy equipment and machinery. Whether it\'s a single delivery or ongoing logistics support, our experienced team ensures your assets are moved safely, on time, and with utmost care.',
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-32 bg-background relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-accent font-bold text-sm uppercase tracking-[0.3em] mb-4"
            >
              Our Expertise
            </motion.div>
            <SplitText
              text="INDUSTRIAL"
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground tracking-tight leading-none"
            />
            <SplitText
              text="CAPABILITIES"
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground/40 font-outline tracking-tight leading-none"
              delay={0.2}
            />
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-foreground/60 max-w-sm text-lg"
          >
            Leveraging decades of experience to provide high-capacity solutions for the most demanding environments.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group h-full"
            >
              <SpotlightCard className="h-full glass rounded-3xl p-10 transition-all duration-500 hover:bg-background/80 hover:premium-shadow flex flex-col justify-between border-white/5 relative overflow-hidden">
                {/* Subtle Background Icon */}
                <div className="absolute -right-8 -bottom-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 scale-[2.5] rotate-12 pointer-events-none">
                  {service.icon}
                </div>

                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-10 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-500">
                    {service.icon}
                  </div>

                  <h3 className="text-3xl font-black text-foreground mb-6 tracking-tight group-hover:text-accent transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-lg sm:text-xl text-foreground/60 leading-relaxed group-hover:text-foreground/80 transition-colors duration-300 font-medium">
                    {service.description}
                  </p>
                </div>

                <Link
                  href="#contact"
                  className="relative z-10 inline-flex items-center gap-3 text-accent font-black text-xs tracking-[0.3em] uppercase mt-12 group/link"
                >
                  <span className="relative">
                    EXPLORE DETAILS
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent transition-transform duration-300 origin-right scale-x-0 group-hover/link:origin-left group-hover/link:scale-x-100" />
                  </span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover/link:translate-x-2" />
                </Link>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
