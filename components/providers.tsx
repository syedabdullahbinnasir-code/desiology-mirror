'use client'

import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { motion, AnimatePresence, useSpring, useMotionValue } from 'framer-motion'
import { usePathname } from 'next/navigation'

import { ScrollToTop } from './layout/ScrollToTop'
import { Preloader } from './layout/Preloader'

export function Providers({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const [isHovered, setIsHovered] = useState(false)
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    const springConfig = { damping: 20, stiffness: 100 }
    const cursorX = useSpring(mouseX, springConfig)
    const cursorY = useSpring(mouseY, springConfig)
    const cursorScale = useSpring(isHovered ? 1.5 : 1, springConfig)

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX)
            mouseY.set(e.clientY)

            const target = e.target as HTMLElement
            const isClickable = target.closest('a, button, [role="button"]')
            setIsHovered(!!isClickable)
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [mouseX, mouseY])

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
            infinite: false,
        })

            // Expose lenis globally for ScrollToTop or other components
            ; (window as any).lenis = lenis

        function raf(time: number) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)

        // Global anchor click listener for smooth scroll
        const handleAnchorClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement
            const anchor = target.closest('a')
            if (anchor && anchor.hash && anchor.origin === window.location.origin) {
                const element = document.querySelector(anchor.hash)
                if (element) {
                    e.preventDefault()
                    lenis.scrollTo(element as HTMLElement)
                }
            }
        }

        document.addEventListener('click', handleAnchorClick)

        return () => {
            lenis.destroy()
            document.removeEventListener('click', handleAnchorClick)
            delete (window as any).lenis
        }
    }, [])

    return (
        <>
            <motion.div
                style={{
                    translateX: cursorX,
                    translateY: cursorY,
                    scale: cursorScale
                }}
                className="fixed top-0 left-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
            />
            <Preloader />
            <ScrollToTop />
            <AnimatePresence mode="wait">
                <motion.div
                    key={pathname}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                    {children}
                </motion.div>
            </AnimatePresence>
        </>
    )
}
