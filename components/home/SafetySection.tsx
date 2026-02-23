'use client'

import { CheckCircle, ShieldAlert, Users } from 'lucide-react'
import Image from 'next/image'
import { motion } from 'framer-motion'

interface SafetyCard {
  icon: React.ReactNode
  title: string
  description: string
}

const safetyFeatures: SafetyCard[] = [
  {
    icon: <ShieldAlert className="w-8 h-8" />,
    title: 'Certified Equipment',
    description: 'All machinery meets international safety standards and undergoes regular inspections.',
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Trained Operators',
    description: 'Our team holds valid certifications and participates in continuous safety training programs.',
  },
  {
    icon: <CheckCircle className="w-8 h-8" />,
    title: 'Regular Maintenance',
    description: 'Preventive maintenance schedules ensure optimal performance and maximum safety on every job.',
  },
]

export function SafetySection() {
  return (
    <section id="safety" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Visual Area */}
          <div className="relative h-[600px] rounded-[2.5rem] overflow-hidden order-2 lg:order-1 border border-white/5">
            <div className="absolute inset-0 bg-secondary flex items-center justify-center">
              <div className="text-center p-8 sm:p-12">
                <div className="text-white font-black text-6xl sm:text-8xl leading-none tracking-tighter mb-4 opacity-10">SAFETY</div>
                <div className="text-accent font-black text-7xl sm:text-9xl leading-none tracking-tighter">ESTD</div>
                <div className="text-white font-bold text-xs sm:text-sm uppercase tracking-[0.4em] mt-4">Since 1929</div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />

            {/* Overlay Safety Badge */}
            <div className="absolute top-8 left-8 glass px-6 py-4 rounded-2xl flex items-center gap-4 border-accent/20">
              <ShieldAlert className="w-8 h-8 text-accent" />
              <div className="text-sm font-bold uppercase tracking-widest">Certified Ops</div>
            </div>
          </div>

          {/* Content Area */}
          <div className="space-y-12 order-1 lg:order-2">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-accent font-bold text-sm uppercase tracking-[0.3em]"
              >
                Core Priority
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl sm:text-6xl font-black text-foreground tracking-tighter leading-[0.9]"
              >
                UNCOMPROMISED <br />
                <span className="text-foreground/40 text-3xl sm:text-5xl">STANDARDS</span>
              </motion.h2>
              <p className="text-lg sm:text-xl text-foreground/60 font-medium">
                At Crescent Enterprises, safety isn't just a protocol—it's our core value. We ensure every operation is executed with the highest standards.
              </p>
            </div>

            {/* Safety Cards */}
            <div className="grid gap-4">
              {safetyFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="glass p-6 rounded-2xl border-white/5 hover:border-accent/20 transition-all duration-300 flex gap-6 items-center group">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground text-lg">{feature.title}</h3>
                      <p className="text-sm text-foreground/50">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>


          </div>
        </div>
      </div>
    </section>
  )
}
