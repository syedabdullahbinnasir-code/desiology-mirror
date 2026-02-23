'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { SplitText } from '@/components/ui/split-text'

const galleryImages = [
  { id: 1, title: 'Contract Lifting Services', src: 'https://placehold.co/400x300?text=Contract+Lifting' },
  { id: 2, title: 'Heavy Machinery Transport', src: 'https://placehold.co/400x300?text=Heavy+Transport' },
  { id: 3, title: 'Crane Fleet Operations', src: 'https://placehold.co/400x300?text=Crane+Fleet' },
  { id: 4, title: 'Scissor Lift Projects', src: 'https://placehold.co/400x300?text=Scissor+Lifts' },
  { id: 5, title: 'Industrial Equipment Placement', src: 'https://placehold.co/400x300?text=Equipment+Placement' },
  { id: 6, title: '250T Capacity Operations', src: 'https://placehold.co/400x300?text=Heavy+Lifting' },
]

export function GallerySection() {
  return (
    <section id="gallery" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-accent font-bold text-sm uppercase tracking-[0.3em] mb-4"
          >
            Capabilities
          </motion.div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-2">
              <SplitText
                text="EQUIPMENT"
                className="text-4xl sm:text-6xl lg:text-7xl font-black text-foreground tracking-tight leading-none"
              />
              <SplitText
                text="IN ACTION"
                className="text-4xl sm:text-6xl lg:text-7xl font-black text-foreground/40 font-outline tracking-tight leading-none"
                delay={0.2}
              />
            </div>
            <p className="text-lg sm:text-xl text-foreground/60 max-w-sm pb-2">
              Explore our operations across Pakistan. Reaching heights with precision and safety.
            </p>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden glass border-white/5 cursor-pointer">
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  <Image
                    src={image.src}
                    alt={image.title}
                    fill
                    className="object-cover brightness-[0.4] group-hover:brightness-100 transition-all duration-700"
                  />
                </motion.div>

                {/* Overlay Card */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="glass p-6 rounded-2xl border-white/10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-lg font-bold text-foreground">
                      {image.title}
                    </h3>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button
            size="lg"
            asChild
          >
            <Link href="#contact">FULL PORTFOLIO</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
