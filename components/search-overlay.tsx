'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, X, TrendingUp } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { products, formatPrice, categories } from '@/lib/products'
import { cn } from '@/lib/utils'

interface SearchOverlayProps {
  isOpen: boolean
  onClose: () => void
}

const popularSearches = ['Khussa', 'Kolhapuri', 'Wedding', 'Premium Leather', 'New Arrivals']

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('')
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const saved = localStorage.getItem('desiology-recent-searches')
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to parse recent searches', e)
      }
    }
  }, [])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const filteredProducts = query.length >= 2
    ? products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 6)
    : []

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) return
    
    const updated = [searchQuery, ...recentSearches.filter(s => s !== searchQuery)].slice(0, 5)
    setRecentSearches(updated)
    localStorage.setItem('desiology-recent-searches', JSON.stringify(updated))
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-8">
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-6 right-6"
        >
          <X className="h-6 w-6" />
          <span className="sr-only">Close search</span>
        </Button>

        {/* Search Input */}
        <div className="max-w-2xl mx-auto mt-16">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
            <Input
              ref={inputRef}
              type="search"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
              className="h-14 pl-14 pr-4 text-lg border-2 border-primary/20 focus:border-primary rounded-full"
            />
          </div>
        </div>

        {/* Search Results or Suggestions */}
        <div className="max-w-4xl mx-auto mt-12">
          {query.length >= 2 ? (
            <>
              {filteredProducts.length > 0 ? (
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-4">
                    Products ({filteredProducts.length})
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {filteredProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        onClick={onClose}
                        className="group flex items-center gap-4 p-3 rounded-xl hover:bg-muted transition-colors"
                      >
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                          <Image
                            src={product.images[0] || "/placeholder.svg"}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium truncate group-hover:text-primary transition-colors">
                            {product.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">{product.category}</p>
                          <p className="text-sm font-semibold text-primary">
                            {formatPrice(product.price)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-6">
                    <Link
                      href={`/collections?search=${encodeURIComponent(query)}`}
                      onClick={onClose}
                      className="text-primary font-medium hover:underline"
                    >
                      View all results for "{query}"
                    </Link>
                  </div>
                </div>
              ) : (
                <p className="text-center text-muted-foreground">
                  No products found for "{query}"
                </p>
              )}
            </>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {/* Popular Searches */}
              <div>
                <h3 className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-4">
                  <TrendingUp className="h-4 w-4" />
                  Popular Searches
                </h3>
                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((search) => (
                    <button
                      key={search}
                      onClick={() => setQuery(search)}
                      className="px-4 py-2 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors text-sm"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-4">
                    Recent Searches
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((search) => (
                      <button
                        key={search}
                        onClick={() => setQuery(search)}
                        className="px-4 py-2 rounded-full border border-border hover:border-primary hover:text-primary transition-colors text-sm"
                      >
                        {search}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Categories */}
              <div className="md:col-span-2">
                <h3 className="text-sm font-medium text-muted-foreground mb-4">
                  Browse Categories
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/collections/${category.slug}`}
                      onClick={onClose}
                      className="p-4 rounded-xl bg-muted hover:bg-primary hover:text-primary-foreground transition-colors text-center"
                    >
                      <p className="font-medium">{category.name}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
