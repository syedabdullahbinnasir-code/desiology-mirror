'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Search, Heart, ShoppingBag, User, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'
import { cn } from '@/lib/utils'
import { categories } from '@/lib/products'
import { SearchOverlay } from './search-overlay'
import { CartDrawer } from './cart-drawer'
import { MobileMenu } from './mobile-menu'

import { AnnouncementBar } from '@/components/announcement-bar'

const navLinks = [
  { name: 'New', href: '/collections/new' },
  { name: 'Collections', href: '/collections', hasDropdown: true },
  { name: 'Sale', href: '/collections/sale' },
  { name: 'Custom Orders', href: '/pages/custom' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [showMegaMenu, setShowMegaMenu] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const pathname = usePathname()
  const { itemCount, wishlist } = useCart()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex flex-col">
      <AnnouncementBar />
      <header
        className={cn(
          'w-full transition-all duration-300',
          isScrolled
            ? 'glass shadow-lg py-3'
            : 'bg-transparent py-4'
        )}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setShowMobileMenu(true)}
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </Button>

            <Link href="/" className="flex-shrink-0 flex flex-col items-center">
              <h1 className="text-2xl lg:text-3xl font-serif font-bold gradient-text leading-tight pb-1">
                Desiology
              </h1>
              <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-medium">
                Handcrafted Luxury
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.hasDropdown && setShowMegaMenu(true)}
                  onMouseLeave={() => link.hasDropdown && setShowMegaMenu(false)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      'flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary',
                      pathname === link.href ? 'text-primary' : 'text-foreground'
                    )}
                  >
                    {link.name}
                    {link.hasDropdown && (
                      <ChevronDown className={cn(
                        'h-4 w-4 transition-transform',
                        showMegaMenu && 'rotate-180'
                      )} />
                    )}
                  </Link>

                  {/* Mega Menu */}
                  {link.hasDropdown && showMegaMenu && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4">
                      <div className="glass rounded-2xl p-6 min-w-[600px] shadow-xl">
                        <div className="grid grid-cols-3 gap-8">
                          {/* Categories */}
                          <div>
                            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">
                              Shop by Category
                            </h3>
                            <ul className="space-y-3">
                              {categories.map((cat) => (
                                <li key={cat.slug}>
                                  <Link
                                    href={`/collections/${cat.slug}`}
                                    className="text-sm hover:text-primary transition-colors"
                                  >
                                    {cat.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Occasions */}
                          <div>
                            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">
                              Shop by Occasion
                            </h3>
                            <ul className="space-y-3">
                              <li><Link href="/collections?tag=wedding" className="text-sm hover:text-primary transition-colors">Wedding</Link></li>
                              <li><Link href="/collections?tag=formal" className="text-sm hover:text-primary transition-colors">Formal Events</Link></li>
                              <li><Link href="/collections?tag=casual" className="text-sm hover:text-primary transition-colors">Casual Daily</Link></li>
                              <li><Link href="/collections?tag=festive" className="text-sm hover:text-primary transition-colors">Festive Wear</Link></li>
                            </ul>
                          </div>

                          {/* Featured */}
                          <div>
                            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">
                              Collections
                            </h3>
                            <ul className="space-y-3">
                              <li><Link href="/collections?tag=premium" className="text-sm hover:text-primary transition-colors">Premium Leather</Link></li>
                              <li><Link href="/collections/new" className="text-sm hover:text-primary transition-colors">New Arrivals</Link></li>
                              <li><Link href="/collections?sort=best-selling" className="text-sm hover:text-primary transition-colors">Best Sellers</Link></li>
                              <li><Link href="/collections/sale" className="text-sm hover:text-primary transition-colors">On Sale</Link></li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowSearch(true)}
                className="hover:bg-primary/10"
              >
                <Search className="h-5 w-5" />
                <span className="sr-only">Search</span>
              </Button>

              <Link href="/wishlist" className="hidden sm:block">
                <Button variant="ghost" size="icon" className="relative hover:bg-primary/10">
                  <Heart className="h-5 w-5" />
                  {wishlist.length > 0 && (
                    <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-medium text-primary-foreground flex items-center justify-center">
                      {wishlist.length}
                    </span>
                  )}
                  <span className="sr-only">Wishlist</span>
                </Button>
              </Link>

              <Link href="/login" className="hidden sm:block">
                <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Account</span>
                </Button>
              </Link>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowCart(true)}
                className="relative hover:bg-primary/10"
              >
                <ShoppingBag className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-[10px] font-medium text-primary-foreground flex items-center justify-center animate-pulse">
                    {itemCount}
                  </span>
                )}
                <span className="sr-only">Cart</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Overlays */}
      <SearchOverlay isOpen={showSearch} onClose={() => setShowSearch(false)} />
      <CartDrawer isOpen={showCart} onClose={() => setShowCart(false)} />
      <MobileMenu isOpen={showMobileMenu} onClose={() => setShowMobileMenu(false)} />
    </div>
  )
}
