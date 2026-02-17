'use client'

import React from "react"

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Heart, ShoppingBag, Eye, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'
import { getFeaturedProducts, formatPrice } from '@/lib/products'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import type { Product } from '@/lib/types'

export function FeaturedProducts() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const products = getFeaturedProducts()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section ref={sectionRef} className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className={cn(
          'flex items-end justify-between mb-10 transition-all duration-700',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        )}>
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2">
              Featured <span className="gradient-text">Collection</span>
            </h2>
            <p className="text-muted-foreground">
              Handpicked designs loved by our customers
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('left')}
              className="rounded-full"
            >
              <ChevronLeft className="h-5 w-5" />
              <span className="sr-only">Scroll left</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('right')}
              className="rounded-full"
            >
              <ChevronRight className="h-5 w-5" />
              <span className="sr-only">Scroll right</span>
            </Button>
          </div>
        </div>

        {/* Products Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar"
        >
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              isVisible={isVisible}
              index={index}
            />
          ))}
        </div>

        {/* View All Link */}
        <div className={cn(
          'text-center mt-10 transition-all duration-700 delay-500',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        )}>
          <Button variant="outline" size="lg" asChild>
            <Link href="/collections">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function ProductCard({ product, isVisible, index }: { product: Product; isVisible: boolean; index: number }) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useCart()
  const [isHovered, setIsHovered] = useState(false)
  const inWishlist = isInWishlist(product.id)

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    if (inWishlist) {
      removeFromWishlist(product.id)
      toast.info('Removed from wishlist')
    } else {
      addToWishlist({
        productId: product.id,
        name: product.name,
        image: product.images[0],
        price: product.price,
        slug: product.slug,
      })
      toast.success('Added to wishlist')
    }
  }

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    const availableSize = product.sizes.find(s => s.available)
    if (!availableSize) {
      toast.error('Product is out of stock')
      return
    }
    
    addToCart({
      productId: product.id,
      name: product.name,
      image: product.images[0],
      price: product.price,
      size: availableSize.size,
      quantity: 1,
      slug: product.slug,
    })
    toast.success(`${product.name} added to cart`)
  }

  return (
    <Link
      href={`/products/${product.slug}`}
      className={cn(
        'group flex-shrink-0 w-[280px] snap-start transition-all duration-500',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative rounded-2xl overflow-hidden bg-card premium-shadow transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl">
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
          <Image
            src={product.images[0] || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && (
              <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                New
              </span>
            )}
            {product.isOnSale && (
              <span className="px-3 py-1 rounded-full bg-destructive text-destructive-foreground text-xs font-semibold">
                Sale
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className={cn(
              'absolute top-3 right-3 p-2 rounded-full transition-all duration-300',
              inWishlist
                ? 'bg-primary text-primary-foreground'
                : 'bg-background/80 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground'
            )}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className={cn('h-4 w-4', inWishlist && 'fill-current')} />
          </button>

          {/* Quick Actions Overlay */}
          <div className={cn(
            'absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent transition-opacity duration-300',
            isHovered ? 'opacity-100' : 'opacity-0'
          )}>
            <div className="absolute bottom-4 left-4 right-4 flex gap-2">
              <Button
                size="sm"
                variant="secondary"
                className="flex-1 rounded-full"
                onClick={handleQuickAdd}
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                Quick Add
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="rounded-full px-3"
              >
                <Eye className="h-4 w-4" />
                <span className="sr-only">Quick view</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  'h-3 w-3',
                  i < Math.floor(product.rating)
                    ? 'text-primary fill-primary'
                    : 'text-muted-foreground'
                )}
              />
            ))}
            <span className="text-xs text-muted-foreground ml-1">
              ({product.reviewCount})
            </span>
          </div>
          
          <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
          
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold gradient-text">
              {formatPrice(product.price)}
            </span>
            <div className="flex items-center gap-1">
              {product.sizes.filter(s => s.available).slice(0, 4).map((size) => (
                <span
                  key={size.size}
                  className="w-6 h-6 rounded-full border text-xs flex items-center justify-center"
                >
                  {size.size}
                </span>
              ))}
              {product.sizes.filter(s => s.available).length > 4 && (
                <span className="text-xs text-muted-foreground">+</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
