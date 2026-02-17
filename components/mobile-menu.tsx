'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { X, ChevronDown, User, Heart, Phone, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { categories } from '@/lib/products'
import { cn } from '@/lib/utils'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com/desiology' },
  { name: 'Facebook', href: 'https://facebook.com/desiology' },
  { name: 'WhatsApp', href: 'https://wa.me/923294355783' },
]

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      setExpandedSection(null)
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 z-[100] bg-foreground/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={onClose}
      />

      {/* Menu */}
      <div
        className={cn(
          'fixed top-0 left-0 z-[101] h-full w-full max-w-sm bg-background shadow-2xl transition-transform duration-300 lg:hidden',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-2xl font-serif font-bold gradient-text">
              Desiology
            </h2>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
              <span className="sr-only">Close menu</span>
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-2">
              <li>
                <Link
                  href="/collections/new"
                  onClick={onClose}
                  className="flex items-center p-3 rounded-lg hover:bg-muted transition-colors font-medium"
                >
                  New Arrivals
                </Link>
              </li>

              {/* Collections Accordion */}
              <li>
                <button
                  onClick={() => toggleSection('collections')}
                  className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-muted transition-colors font-medium"
                >
                  Collections
                  <ChevronDown className={cn(
                    'h-4 w-4 transition-transform',
                    expandedSection === 'collections' && 'rotate-180'
                  )} />
                </button>
                {expandedSection === 'collections' && (
                  <ul className="ml-4 mt-2 space-y-1 border-l-2 border-primary/20 pl-4">
                    {categories.map((category) => (
                      <li key={category.slug}>
                        <Link
                          href={`/collections/${category.slug}`}
                          onClick={onClose}
                          className="block p-2 rounded-lg hover:bg-muted transition-colors text-sm"
                        >
                          {category.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              {/* Occasions Accordion */}
              <li>
                <button
                  onClick={() => toggleSection('occasions')}
                  className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-muted transition-colors font-medium"
                >
                  Shop by Occasion
                  <ChevronDown className={cn(
                    'h-4 w-4 transition-transform',
                    expandedSection === 'occasions' && 'rotate-180'
                  )} />
                </button>
                {expandedSection === 'occasions' && (
                  <ul className="ml-4 mt-2 space-y-1 border-l-2 border-primary/20 pl-4">
                    <li>
                      <Link href="/collections?tag=wedding" onClick={onClose} className="block p-2 rounded-lg hover:bg-muted transition-colors text-sm">
                        Wedding
                      </Link>
                    </li>
                    <li>
                      <Link href="/collections?tag=formal" onClick={onClose} className="block p-2 rounded-lg hover:bg-muted transition-colors text-sm">
                        Formal Events
                      </Link>
                    </li>
                    <li>
                      <Link href="/collections?tag=casual" onClick={onClose} className="block p-2 rounded-lg hover:bg-muted transition-colors text-sm">
                        Casual Daily
                      </Link>
                    </li>
                    <li>
                      <Link href="/collections?tag=festive" onClick={onClose} className="block p-2 rounded-lg hover:bg-muted transition-colors text-sm">
                        Festive Wear
                      </Link>
                    </li>
                  </ul>
                )}
              </li>

              <li>
                <Link
                  href="/collections/sale"
                  onClick={onClose}
                  className="flex items-center p-3 rounded-lg hover:bg-muted transition-colors font-medium text-red-600"
                >
                  Sale
                </Link>
              </li>

              <li>
                <Link
                  href="/pages/custom"
                  onClick={onClose}
                  className="flex items-center p-3 rounded-lg hover:bg-muted transition-colors font-medium"
                >
                  Custom Orders
                </Link>
              </li>
            </ul>

            {/* User Actions */}
            <div className="mt-8 pt-6 border-t space-y-2">
              <Link
                href="/login"
                onClick={onClose}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
              >
                <User className="h-5 w-5" />
                <span>Account</span>
              </Link>
              <Link
                href="/wishlist"
                onClick={onClose}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
              >
                <Heart className="h-5 w-5" />
                <span>Wishlist</span>
              </Link>
            </div>

            {/* Contact Info */}
            <div className="mt-8 pt-6 border-t space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Contact Us
              </h3>
              <a
                href="tel:+923294355783"
                className="flex items-center gap-3 text-sm hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4" />
                +92 329 4355783
              </a>
              <a
                href="mailto:info@desiology.com"
                className="flex items-center gap-3 text-sm hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4" />
                info@desiology.com
              </a>
            </div>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t">
            <div className="flex items-center justify-center gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
