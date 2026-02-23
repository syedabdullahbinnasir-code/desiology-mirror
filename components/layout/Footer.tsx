'use client'
import Link from 'next/link'
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'

export function Footer() {
  return (
    <footer className="relative bg-background pt-32 pb-16 overflow-hidden border-t border-white/5" id="contact">
      {/* Background Accents */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-8 flex flex-col items-center md:items-start text-center md:text-left">
            <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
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
            <p className="text-lg sm:text-xl text-foreground/60 leading-relaxed font-medium max-w-md">
              Supporting global industrial operations with precision, strategy, and uncompromised strength since 1929.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <Linkedin className="w-5 h-5" />, href: '#' },
                { icon: <Instagram className="w-5 h-5" />, href: '#' },
                { icon: <Facebook className="w-5 h-5" />, href: '#' },
              ].map((social, i) => (
                <Link
                  key={i}
                  href={social.href}
                  className="w-12 h-12 rounded-xl glass border-white/10 flex items-center justify-center text-foreground/60 hover:text-accent hover:border-accent/40 hover:scale-110 active:scale-95 transition-all duration-300"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="space-y-6 flex flex-col items-center md:items-start">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-accent">Navigation</h3>
              <ul className="space-y-4 text-center md:text-left">
                {['Home', 'About Us', 'Services', 'Projects'].map((item) => (
                  <li key={item}>
                    <Link
                      href={item === 'About Us' ? '#about-section' : item === 'Home' ? '#home' : item === 'Projects' ? '#gallery' : `#${item.toLowerCase()}`}
                      className="text-foreground/50 hover:text-foreground transition-colors font-medium text-lg"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 md:col-span-2 flex flex-col items-center md:items-start">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-accent">Contact Details</h3>
              <ul className="space-y-6 text-center md:text-left">
                <li className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-foreground/30 block">Phone</span>
                  <a href="tel:+924235882818" className="text-lg sm:text-xl font-bold text-foreground hover:text-accent transition-colors">+92(42)35882818</a>
                </li>
                <li className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-foreground/30 block">Email</span>
                  <a href="mailto:lahore@crescententr.com" className="text-lg sm:text-xl font-bold text-foreground hover:text-accent transition-colors break-all">lahore@crescententr.com</a>
                </li>
                <li className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-foreground/30 block">Office</span>
                    <p className="text-sm font-medium text-foreground/60 leading-relaxed max-w-xs sm:max-w-none">
                      Office No. 12, 2nd Floor, Al-Qadir Heights, 1 Babar Block, New Garden Town, Lahore.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-foreground/30 block">Workshop</span>
                    <p className="text-sm font-medium text-foreground/60 leading-relaxed max-w-xs sm:max-w-none">
                      10 Km Jaranwala Road, Motorway Bridge, Sharakpur.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground/30 text-center">
            © 2026 CRESCENT ENTERPRISES • BUILT FOR STRENGTH
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            {['Privacy Policy', 'Terms of Service'].map((item) => (
              <Link key={item} href="#" className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/30 hover:text-foreground transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
