'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { CartItem, WishlistItem } from './types'

interface CartContextType {
  items: CartItem[]
  wishlist: WishlistItem[]
  addToCart: (item: CartItem) => void
  removeFromCart: (productId: string, size: number, color?: string) => void
  updateQuantity: (productId: string, size: number, color: string | undefined, quantity: number) => void
  clearCart: () => void
  addToWishlist: (item: WishlistItem) => void
  removeFromWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  subtotal: number
  cartTotal: number
  itemCount: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<WishlistItem[]>([])
  const [isHydrated, setIsHydrated] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('desiology-cart')
    const savedWishlist = localStorage.getItem('desiology-wishlist')

    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart))
      } catch (e) {
        console.error('Failed to parse cart', e)
      }
    }

    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist))
      } catch (e) {
        console.error('Failed to parse wishlist', e)
      }
    }

    setIsHydrated(true)
  }, [])

  // Save to localStorage when items change
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('desiology-cart', JSON.stringify(items))
    }
  }, [items, isHydrated])

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('desiology-wishlist', JSON.stringify(wishlist))
    }
  }, [wishlist, isHydrated])

  const addToCart = (item: CartItem) => {
    setItems(prev => {
      const existingIndex = prev.findIndex(
        i => i.productId === item.productId && i.size === item.size && i.color === item.color
      )

      if (existingIndex > -1) {
        const updated = [...prev]
        updated[existingIndex].quantity += item.quantity
        return updated
      }

      return [...prev, item]
    })
  }

  const removeFromCart = (productId: string, size: number, color?: string) => {
    setItems(prev => prev.filter(i => !(i.productId === productId && i.size === size && i.color === color)))
  }

  const updateQuantity = (productId: string, size: number, color: string | undefined, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color)
      return
    }

    setItems(prev => prev.map(item =>
      item.productId === productId && item.size === size && item.color === color
        ? { ...item, quantity }
        : item
    ))
  }

  const clearCart = () => {
    setItems([])
  }

  const addToWishlist = (item: WishlistItem) => {
    setWishlist(prev => {
      if (prev.some(i => i.productId === item.productId)) {
        return prev
      }
      return [...prev, item]
    })
  }

  const removeFromWishlist = (productId: string) => {
    setWishlist(prev => prev.filter(i => i.productId !== productId))
  }

  const isInWishlist = (productId: string) => {
    return wishlist.some(i => i.productId === productId)
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider value={{
      items,
      wishlist,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      subtotal,
      cartTotal: subtotal,
      itemCount,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
