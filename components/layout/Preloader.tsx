'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export function Preloader() {
    const [loading, setLoading] = useState(true)
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer)
                    setTimeout(() => setLoading(false), 200)
                    return 100
                }
                return prev + 4
            })
        }, 20)
        return () => clearInterval(timer)
    }, [])

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{
                        y: '-100%',
                        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
                    }}
                    className="fixed inset-0 z-[9999] bg-background flex flex-col items-center justify-center overflow-hidden"
                >
                    {/* Noise & Mesh Overlay */}
                    <div className="absolute inset-0 bg-mesh opacity-20" />
                    <div className="absolute inset-0 bg-noise opacity-[0.03] mix-blend-overlay" />

                    <div className="relative z-10 w-full max-w-sm px-8 space-y-12">
                        <div className="flex flex-col items-center">
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-8"
                            >
                                <div className="w-10 h-10 border-4 border-background rounded-xl" />
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="font-black text-4xl tracking-tighter text-foreground mb-2"
                            >
                                CRESCENT
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.3 }}
                                className="text-[10px] font-black uppercase tracking-[0.4em]"
                            >
                                Engineering Strength
                            </motion.p>
                        </div>

                        <div className="space-y-4">
                            <div className="h-[2px] w-full bg-foreground/5 relative overflow-hidden">
                                <motion.div
                                    className="absolute top-0 left-0 h-full bg-accent"
                                    initial={{ width: '0%' }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ ease: "linear" }}
                                />
                            </div>
                            <div className="flex justify-center text-[10px] font-black uppercase tracking-widest text-foreground/40">
                                <span>{progress}%</span>
                            </div>
                        </div>
                    </div>

                    {/* Large Background Text */}
                    <motion.div
                        initial={{ opacity: 0, scale: 1.2 }}
                        animate={{ opacity: 0.03, scale: 1 }}
                        transition={{ duration: 2 }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                        <span className="text-[30vw] font-black leading-none">LIFT</span>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
