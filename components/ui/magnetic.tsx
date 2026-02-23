'use client'

import React, { useRef, useState, useEffect } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'

interface MagneticProps {
    children: React.ReactElement
    strength?: number
}

export default function Magnetic({ children, strength = 0.5 }: MagneticProps) {
    const ref = useRef<HTMLDivElement>(null)
    const [position, setPosition] = useState({ x: 0, y: 0 })

    const mouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e
        const { width, height, left, top } = ref.current!.getBoundingClientRect()
        const x = clientX - (left + width / 2)
        const y = clientY - (top + height / 2)
        setPosition({ x: x * strength, y: y * strength })
    }

    const mouseLeave = () => {
        setPosition({ x: 0, y: 0 })
    }

    const { x, y } = position

    const springConfig = { damping: 15, stiffness: 150, mass: 0.1 }
    const xSpring = useSpring(x, springConfig)
    const ySpring = useSpring(y, springConfig)

    return (
        <div
            ref={ref}
            onMouseMove={mouseMove as any}
            onMouseLeave={mouseLeave}
            className="inline-block"
        >
            <motion.div
                style={{
                    x: xSpring,
                    y: ySpring,
                }}
            >
                {children}
            </motion.div>
        </div>
    )
}
