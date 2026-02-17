"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { CheckCircle2, Package, Truck, Mail, ArrowRight, Download, Share2 } from "lucide-react"
import { AnnouncementBar } from "@/components/announcement-bar"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Suspense } from "react"

function OrderConfirmationContent() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get("order") || "DES-XXXXXX"

  const steps = [
    { icon: CheckCircle2, label: "Order Confirmed", status: "complete" },
    { icon: Package, label: "Processing", status: "current" },
    { icon: Truck, label: "Shipped", status: "pending" },
    { icon: Mail, label: "Delivered", status: "pending" },
  ]

  return (
    <main className="pt-32 pb-16 lg:pt-44">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="w-24 h-24 mx-auto mb-8 rounded-full bg-primary/10 flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            <CheckCircle2 className="h-12 w-12 text-primary" />
          </motion.div>
        </motion.div>

        {/* Confirmation Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-12"
        >
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-balance">
            Thank You for Your Order!
          </h1>
          <p className="text-muted-foreground text-lg mb-2">
            Your order has been successfully placed.
          </p>
          <p className="text-sm text-muted-foreground">
            A confirmation email has been sent to your email address.
          </p>
        </motion.div>

        {/* Order Number */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-secondary rounded-xl p-6 mb-8 text-center"
        >
          <p className="text-sm text-muted-foreground mb-1">Order Number</p>
          <p className="text-2xl font-mono font-bold text-primary">{orderNumber}</p>
        </motion.div>

        {/* Order Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12"
        >
          <h2 className="font-serif text-xl font-semibold mb-6 text-center">Order Status</h2>
          <div className="flex items-center justify-between relative">
            {/* Progress Line */}
            <div className="absolute top-6 left-0 right-0 h-0.5 bg-border" />
            <div className="absolute top-6 left-0 h-0.5 bg-primary" style={{ width: "12.5%" }} />

            {steps.map((step, index) => (
              <div key={step.label} className="relative flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center relative z-10 ${step.status === "complete"
                      ? "bg-primary text-primary-foreground"
                      : step.status === "current"
                        ? "bg-primary/20 text-primary border-2 border-primary"
                        : "bg-secondary text-muted-foreground"
                    }`}
                >
                  <step.icon className="h-5 w-5" />
                </div>
                <p
                  className={`text-xs mt-2 text-center ${step.status === "complete" || step.status === "current"
                      ? "text-foreground font-medium"
                      : "text-muted-foreground"
                    }`}
                >
                  {step.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Estimated Delivery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-card border border-border rounded-xl p-6 mb-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Truck className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="font-medium">Estimated Delivery</p>
              <p className="text-muted-foreground">
                {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString("en-PK", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
        </motion.div>

        {/* What's Next */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-12"
        >
          <h2 className="font-serif text-xl font-semibold mb-4">What Happens Next?</h2>
          <div className="space-y-4 text-sm">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                <span className="font-semibold text-primary">1</span>
              </div>
              <div>
                <p className="font-medium">Order Confirmation</p>
                <p className="text-muted-foreground">
                  You will receive an email confirmation with your order details shortly.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                <span className="font-semibold text-primary">2</span>
              </div>
              <div>
                <p className="font-medium">Processing & Quality Check</p>
                <p className="text-muted-foreground">
                  Our artisans will carefully prepare and inspect your handcrafted footwear.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                <span className="font-semibold text-primary">3</span>
              </div>
              <div>
                <p className="font-medium">Shipping Notification</p>
                <p className="text-muted-foreground">
                  Once shipped, you will receive tracking information via email and SMS.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                <span className="font-semibold text-primary">4</span>
              </div>
              <div>
                <p className="font-medium">Delivery</p>
                <p className="text-muted-foreground">
                  Your order will be delivered to your doorstep within 3-5 business days.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <Separator className="my-8" />

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild size="lg">
            <Link href="/collections/all">
              Continue Shopping
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="gap-2 bg-transparent">
            <Download className="h-5 w-5" />
            Download Invoice
          </Button>
          <Button variant="outline" size="lg" className="gap-2 bg-transparent">
            <Share2 className="h-5 w-5" />
            Share Order
          </Button>
        </motion.div>

        {/* Support Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground text-sm">
            Questions about your order?{" "}
            <Link href="/contact" className="text-primary hover:underline">
              Contact our support team
            </Link>{" "}
            or call us at{" "}
            <a href="tel:+923001234567" className="text-primary hover:underline">
              +92 300 123 4567
            </a>
          </p>
        </motion.div>
      </div>
    </main>
  )
}

export default function OrderConfirmationPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <Suspense fallback={
        <main className="pt-32 pb-16 lg:pt-44">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-secondary animate-pulse" />
            <div className="h-10 w-64 mx-auto bg-secondary rounded animate-pulse mb-4" />
            <div className="h-6 w-48 mx-auto bg-secondary rounded animate-pulse" />
          </div>
        </main>
      }>
        <OrderConfirmationContent />
      </Suspense>

      <Footer />
    </div>
  )
}
