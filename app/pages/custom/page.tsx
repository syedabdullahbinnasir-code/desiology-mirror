"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { AnnouncementBar } from "@/components/announcement-bar"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { Sparkles, MessageCircle, Clock, CheckCircle2, ChevronRight } from "lucide-react"

export default function CustomOrdersPage() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        setTimeout(() => {
            setIsSubmitting(false)
            setSubmitted(true)
            toast.success("Request submitted successfully!")
        }, 2000)
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-36 lg:pt-44 pb-16">
                <div className="container mx-auto px-4">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-sm mb-8">
                        <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                            Home
                        </Link>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        <span className="text-foreground font-medium">
                            Custom Orders
                        </span>
                    </nav>

                    <section className="max-w-4xl mx-auto mb-16 text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="font-serif text-4xl md:text-5xl font-bold mb-6"
                        >
                            Create Your <span className="gradient-text">Dream Footwear</span>
                        </motion.h1>
                        <p className="text-muted-foreground text-lg mb-8">
                            At Desiology, we offer custom design services for special occasions. From bridal khussas to bridesmaid sets, we bring your vision to life.
                        </p>

                        <div className="grid md:grid-cols-3 gap-8 mb-16">
                            {[
                                { icon: MessageCircle, title: "Consultation", desc: "Share your requirements and preferences with our design team." },
                                { icon: Sparkles, title: "Mockup", desc: "We'll create a digital or physical prototype for your approval." },
                                { icon: Clock, title: "Production", desc: "Our master artisans handcraft your unique footwear (3-4 weeks)." }
                            ].map((step, i) => (
                                <div key={i} className="p-6 bg-card rounded-2xl border border-border">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                        <step.icon className="h-6 w-6 text-primary" />
                                    </div>
                                    <h3 className="font-semibold mb-2">{step.title}</h3>
                                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <div className="max-w-2xl mx-auto p-8 glass rounded-3xl border border-border">
                        {submitted ? (
                            <div className="text-center py-12">
                                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="h-10 w-10 text-primary" />
                                </div>
                                <h2 className="text-2xl font-bold mb-4">Thank you!</h2>
                                <p className="text-muted-foreground mb-6">
                                    Your custom request has been received. Our team will contact you within 24-48 hours via WhatsApp or Email.
                                </p>
                                <Button onClick={() => setSubmitted(false)}>Submit Another Request</Button>
                            </div>
                        ) : (
                            <>
                                <h2 className="text-2xl font-bold mb-6 text-center">Custom Order Request</h2>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Full Name</Label>
                                            <Input id="name" placeholder="John Doe" required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="email">Email Address</Label>
                                            <Input id="email" type="email" placeholder="john@example.com" required />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="whatsapp">WhatsApp Number</Label>
                                        <Input id="whatsapp" placeholder="+92 300 1234567" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="occasion">Occasion Type</Label>
                                        <Input id="occasion" placeholder="Wedding / Mehendi / Formal" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="requirements">Customization Details</Label>
                                        <Textarea
                                            id="requirements"
                                            placeholder="Describe your colors, designs, or specific embellishments..."
                                            className="min-h-[120px]"
                                            required
                                        />
                                    </div>
                                    <Button type="submit" className="w-full h-12 text-lg rounded-xl" disabled={isSubmitting}>
                                        {isSubmitting ? "Submitting..." : "Send Request"}
                                    </Button>
                                    <p className="text-xs text-center text-muted-foreground">
                                        For urgent queries, WhatsApp us directly at +92 321 5577041
                                    </p>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
