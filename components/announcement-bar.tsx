'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

const announcements = [
  'Free Shipping Across Pakistan',
  'New Eid Collection Launched',
  'Shop Now & Save 20%',
  'Premium Handcrafted Footwear',
]

export function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="relative bg-primary text-primary-foreground py-2 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...announcements, ...announcements].map((text, index) => (
          <span key={index} className="mx-8 text-sm font-medium flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/60" />
            {text}
          </span>
        ))}
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-primary-foreground/10 rounded transition-colors"
        aria-label="Close announcement"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
