import React from "react"
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from '@/lib/cart-context'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Desiology - Handcrafted Luxury Footwear | Traditional Pakistani Khussas & Kolhapuris',
    template: '%s | Desiology',
  },
  description: 'Discover premium handcrafted traditional Pakistani footwear. Shop authentic Khussas, Kolhapuris, Sandals & Sliders made by skilled artisans. Free shipping across Pakistan.',
  keywords: ['Khussa', 'Kolhapuri', 'Pakistani footwear', 'handcrafted shoes', 'traditional sandals', 'wedding shoes', 'artisan footwear'],
  authors: [{ name: 'Desiology' }],
  creator: 'Desiology',
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: 'https://desiology.com',
    siteName: 'Desiology',
    title: 'Desiology - Handcrafted Luxury Footwear',
    description: 'Tradition Meets Elegance - Premium handcrafted Pakistani footwear',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Desiology - Handcrafted Luxury Footwear',
    description: 'Tradition Meets Elegance - Premium handcrafted Pakistani footwear',
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFBF7' },
    { media: '(prefers-color-scheme: dark)', color: '#0F0D0C' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased">
        <CartProvider>
          {children}
          <Toaster position="top-right" richColors />
        </CartProvider>
        <Analytics />
      </body>
    </html>
  )
}
