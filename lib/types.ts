export interface SizeStock {
  size: number
  stock: number
  available: boolean
}

export interface Product {
  id: string
  name: string
  category: 'Khussa' | 'Kolhapuri' | 'Sliders' | 'Sandal' | 'Chapal'
  description: string
  price: number
  salePrice?: number
  images: string[]
  sizes: SizeStock[]
  totalStock: number
  features: string[]
  careInstructions: string
  slug: string
  sku?: string
  rating: number
  reviewCount: number
  isFeatured: boolean
  isNew: boolean
  isOnSale: boolean
  isBestSeller?: boolean
  colors?: string[]
  tags: string[]
}

export interface CartItem {
  productId: string
  name: string
  image: string
  price: number
  size: number
  color?: string
  quantity: number
  slug: string
}

export interface WishlistItem {
  productId: string
  name: string
  image: string
  price: number
  slug: string
}

export interface Review {
  id: string
  name: string
  rating: number
  date: string
  comment: string
  verified: boolean
  image?: string
}

export interface ShippingAddress {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  apartment?: string
  city: string
  province: string
  postalCode: string
  country: string
}

export interface Order {
  id: string
  items: CartItem[]
  subtotal: number
  shipping: number
  total: number
  shippingAddress: ShippingAddress
  shippingMethod: 'standard' | 'express' | 'international'
  paymentMethod: 'cod'
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered'
  createdAt: string
}
