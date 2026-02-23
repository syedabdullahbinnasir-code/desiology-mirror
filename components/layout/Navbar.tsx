'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import Magnetic from '@/components/ui/magnetic'
import { motion } from 'framer-motion'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about-section' },
    { label: 'SERVICES', href: '#services' },
    { label: 'GALLERY', href: '#gallery' },
    { label: 'CONTACT', href: '#contact' },
  ]

  return (
    <>
      <nav
        className={`fixed top-0 z-50 w-full transition-all duration-500 ${isScrolled
          ? 'py-4 bg-background/80 backdrop-blur-xl border-b border-white/5 shadow-2xl'
          : 'py-8 bg-transparent'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 md:h-24">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 sm:gap-3 group relative z-[60]">
              <motion.div
                whileHover={{ rotate: 12, scale: 1.1 }}
                className="w-10 h-10 sm:w-12 sm:h-12 bg-accent rounded-2xl flex items-center justify-center shadow-lg shadow-accent/20"
              >
                <div className="w-6 h-6 sm:w-8 sm:h-8 border-4 border-background rounded-xl" />
              </motion.div>
              <div className="flex flex-col">
                <span className="font-black text-xl sm:text-2xl tracking-tighter text-foreground leading-none">CRESCENT</span>
                <span className="text-[8px] sm:text-[10px] font-black tracking-[0.3em] text-foreground/30 uppercase mt-0.5 sm:mt-1">Enterprises</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[11px] font-black tracking-[0.3em] text-foreground/70 hover:text-accent transition-all hover:scale-105"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:flex items-center gap-6">
              <Magnetic strength={0.3}>
                <Button
                  size="lg"
                  asChild
                >
                  <Link href="#contact">GET A QUOTE</Link>
                </Button>
              </Magnetic>
            </div>

            {/* Mobile Menu - render Sheet only after mount to avoid Radix aria-controls hydration mismatch */}
            {mounted ? (
              <Sheet>
                <SheetTrigger asChild className="lg:hidden">
                  <Button variant="ghost" size="icon" className="hover:bg-accent/10 text-foreground">
                    <Menu className="w-6 h-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full sm:w-[400px] bg-background/95 backdrop-blur-2xl border-white/5">
                  <div className="flex flex-col h-full py-12 px-6">
                    <Link href="/" className="flex items-center gap-3 mb-20">
                      <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                        <div className="w-6 h-6 border-2 border-background rounded-lg" />
                      </div>
                      <span className="font-black text-2xl tracking-tighter">CRESCENT</span>
                    </Link>

                    <div className="flex flex-col gap-8 flex-grow">
                      {navLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="text-4xl font-black tracking-tighter text-foreground/40 hover:text-accent hover:translate-x-4 transition-all duration-300"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>

                    <div className="space-y-8">
                      <div className="pt-8 border-t border-white/5 space-y-4">
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30">Connect Details</p>
                        <a href="tel:+924235882818" className="text-2xl font-bold text-foreground block">+92(42)35882818</a>
                        <a href="mailto:lahore@crescententr.com" className="text-lg font-medium text-foreground/50 block">lahore@crescententr.com</a>
                      </div>
                      <Button
                        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl py-8 font-black text-lg tracking-widest"
                        asChild
                      >
                        <Link href="#contact">GET A QUOTE</Link>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            ) : (
              <Button variant="ghost" size="icon" className="lg:hidden hover:bg-accent/10 text-foreground" aria-hidden>
                <Menu className="w-6 h-6" />
              </Button>
            )}
          </div>
        </div>
      </nav>
    </>
  )
}
