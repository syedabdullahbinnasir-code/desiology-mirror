"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { AnnouncementBar } from "@/components/announcement-bar"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Search, Package, MapPin, CheckCircle2, Clock } from "lucide-react"

export default function TrackOrderPage() {
    const [orderId, setOrderId] = useState("")
    const [tracking, setTracking] = useState(false)

    const handleTrack = (e: React.FormEvent) => {
        e.preventDefault()
        if (orderId) {
            setTracking(true)
        }
    }

    const steps = [
        { title: "Order Placed", date: "Jan 12, 2024", completed: true },
        { title: "Order Confirmed", date: "Jan 12, 2024", completed: true },
        { title: "Shipped", date: "Jan 13, 2024", completed: true },
        { title: "Out for Delivery", date: "Jan 14, 2024", completed: false },
        { title: "Delivered", date: "Pending", completed: false }
    ]

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-32 pb-16 lg:pt-44">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto text-center mb-12">
                        <h1 className="font-serif text-4xl font-bold mb-4">Track Your Order</h1>
                        <p className="text-muted-foreground">Enter your order ID below to see the current status of your shipment.</p>
                    </div>

                    <div className="max-w-xl mx-auto mb-12">
                        <form onSubmit={handleTrack} className="flex gap-2">
                            <div className="flex-1">
                                <Input
                                    placeholder="Order ID (e.g., DES-12345)"
                                    value={orderId}
                                    onChange={(e) => setOrderId(e.target.value)}
                                    className="h-12 rounded-xl"
                                />
                            </div>
                            <Button type="submit" className="h-12 px-6 rounded-xl gap-2">
                                <Search className="h-4 w-4" />
                                Track
                            </Button>
                        </form>
                    </div>

                    {tracking && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="max-w-3xl mx-auto glass p-8 rounded-3xl border border-border"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-6 mb-12 pb-6 border-b border-border">
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Order ID</p>
                                    <p className="font-bold text-lg">{orderId.toUpperCase()}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Estimated Delivery</p>
                                    <p className="font-bold text-lg">Jan 15, 2024</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Status</p>
                                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-semibold">
                                        In Transit
                                    </span>
                                </div>
                            </div>

                            <div className="relative space-y-12">
                                {/* Connecting Line */}
                                <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-border z-0" />

                                {steps.map((step, i) => (
                                    <div key={i} className="relative z-10 flex items-start gap-6">
                                        <div className={cn(
                                            "w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-colors",
                                            step.completed ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                                        )}>
                                            {step.completed ? (
                                                <CheckCircle2 className="h-6 w-6" />
                                            ) : (
                                                <Clock className="h-6 w-6" />
                                            )}
                                        </div>
                                        <div>
                                            <h3 className={cn("font-bold", step.completed ? "text-foreground" : "text-muted-foreground")}>
                                                {step.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground">{step.date}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-12 p-6 bg-secondary rounded-2xl flex items-start gap-4">
                                <Package className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                                <div>
                                    <p className="font-bold mb-1">Latest Update</p>
                                    <p className="text-sm text-muted-foreground">
                                        Your package has arrived at the sorting facility in Lahore. It will be out for delivery shortly.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    )
}

function cn(...classes: any[]) {
    return classes.filter(Boolean).join(' ');
}
