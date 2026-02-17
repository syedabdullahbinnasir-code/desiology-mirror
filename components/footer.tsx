'use client'

import React from "react"

import { useState } from 'react'
import Link from 'next/link'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Instagram, Facebook, Mail, Phone, MapPin, ArrowRight, Check } from 'lucide-react'
import { toast } from 'sonner'

const footerLinks = {
  shop: [
    { name: 'Khussas', href: '/collections/khussa' },
    { name: 'Kolhapuris', href: '/collections/kolhapuri' },
    { name: 'Sliders', href: '/collections/sliders' },
    { name: 'Sandals', href: '/collections/sandal' },
    { name: 'New Arrivals', href: '/collections/new' },
    { name: 'Sale', href: '/collections/sale' },
  ],
  support: [
    { name: 'Track Order', href: '/pages/track-order' },
    { name: 'Size Guide', href: '/pages/size-guide' },
    { name: 'Shipping Info', href: '/pages/shipping' },
    { name: 'Returns & Exchanges', href: '/pages/returns' },
    { name: 'FAQs', href: '/pages/faq' },
    { name: 'Contact Us', href: '/contact' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Artisans', href: '/about#artisans' },
    { name: 'Custom Orders', href: '/pages/custom' },
    { name: 'Wholesale', href: '/pages/wholesale' },
    { name: 'Privacy Policy', href: '/pages/privacy' },
    { name: 'Terms of Service', href: '/pages/terms' },
  ],
}

const socialLinks = [
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/desiology' },
  { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/desiology' },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    
    // UI-only subscription
    setIsSubscribed(true)
    toast.success('Welcome to Desiology!', {
      description: 'You\'ll receive 10% off your first order.',
    })
    
    setTimeout(() => {
      setEmail('')
      setIsSubscribed(false)
    }, 3000)
  }

  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter Section */}
      <div className="border-b border-background/10">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3">
              Join Our Community
            </h3>
            <p className="text-background/70 mb-6">
              Get 10% off your first order + exclusive updates on new collections
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background/10 border-background/20 text-background placeholder:text-background/50 focus:border-primary"
                required
              />
              <Button 
                type="submit" 
                className="bg-primary hover:bg-primary/90 flex-shrink-0"
                disabled={isSubscribed}
              >
                {isSubscribed ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <ArrowRight className="h-5 w-5" />
                )}
              </Button>
            </form>
            <p className="text-xs text-background/50 mt-4">
              Join 50,000+ subscribers. We respect your inbox.
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <h2 className="text-2xl font-serif font-bold text-primary">
                Desiology
              </h2>
            </Link>
            <p className="text-sm text-background/70 mb-4">
              Tradition Meets Elegance. Handcrafted luxury footwear celebrating Pakistani heritage.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-background/10 hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">
              Shop
            </h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">
              Support
            </h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+923294355783"
                  className="flex items-center gap-2 text-sm text-background/70 hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  +92 329 4355783
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/923215577041"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-background/70 hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Wholesale: +92 321 5577041
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@desiology.com"
                  className="flex items-center gap-2 text-sm text-background/70 hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  info@desiology.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-background/70">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Lahore, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-background/60 text-center md:text-left">
              © {new Date().getFullYear()} Desiology. All rights reserved. Handcrafted with love in Pakistan.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-sm text-background/60">
                <span>Accepted:</span>
                <span className="font-medium text-background">COD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
