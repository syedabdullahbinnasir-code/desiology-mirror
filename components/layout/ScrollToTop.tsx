'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const toggleVisibility = () => {
            // Show button if scrolled down more than 400px
            if (window.scrollY > 400) {
                setIsVisible(true)
            } else {
                setIsVisible(false)
            }
        }

        window.addEventListener('scroll', toggleVisibility)
        return () => window.removeEventListener('scroll', toggleVisibility)
    }, [])

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        })

        // If Lenis is being used, we should ideally use its scrollTo method
        // But standard scrollTo with smooth behavior is a safe fallback
        // Or we can rely on Lenis catching this if configured correctly
        if ((window as any).lenis) {
            (window as any).lenis.scrollTo(0)
        }
    }

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 20 }}
                    className="fixed bottom-8 right-8 z-[100]"
                >
                    <Button
                        size="icon"
                        onClick={scrollToTop}
                        className="w-12 h-12 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-2xl hover:scale-110 active:scale-95 transition-all group border border-white/10"
                    >
                        <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
                        <span className="sr-only">Scroll to top</span>
                    </Button>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
