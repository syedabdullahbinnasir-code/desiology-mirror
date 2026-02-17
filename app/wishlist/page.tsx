"use client"

import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronRight, Heart, ShoppingBag, ArrowRight, Trash2 } from "lucide-react"
import { AnnouncementBar } from "@/components/announcement-bar"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { toast } from "sonner"
import { formatPrice } from "@/lib/products"

export default function WishlistPage() {
    const { wishlist, removeFromWishlist, addToCart } = useCart()

    const handleMoveToCart = (item: any) => {
        addToCart({
            productId: item.productId,
            name: item.name,
            image: item.image,
            price: item.price,
            size: 38, // Default size for move to cart
            quantity: 1,
            slug: item.slug
        })
        removeFromWishlist(item.productId)
        toast.success("Moved to cart")
    }

    if (wishlist.length === 0) {
        return (
            <div className="min-h-screen bg-background">
                <Header />

                <main className="pt-32 pb-16 lg:pt-44">
                    <div className="container mx-auto px-4">
                        <nav className="flex items-center gap-2 text-sm mb-8">
                            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                                Home
                            </Link>
                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                            <span className="text-foreground font-medium">Wishlist</span>
                        </nav>

                        <div className="text-center py-20">
                            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
                                <Heart className="h-12 w-12 text-muted-foreground" />
                            </div>
                            <h1 className="font-serif text-3xl font-bold mb-4">Your wishlist is empty</h1>
                            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                                Save your favorite items here to keep track of them and buy them later.
                            </p>
                            <Button asChild size="lg">
                                <Link href="/collections/all">
                                    Browse Products
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </main>

                <Footer />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-32 pb-16 lg:pt-44">
                <div className="container mx-auto px-4">
                    <nav className="flex items-center gap-2 text-sm mb-8">
                        <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                            Home
                        </Link>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        <span className="text-foreground font-medium">Wishlist</span>
                    </nav>

                    <h1 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-center md:text-left">
                        My Wishlist ({wishlist.length} {wishlist.length === 1 ? "item" : "items"})
                    </h1>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        <AnimatePresence>
                            {wishlist.map((item) => (
                                <motion.div
                                    key={item.productId}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="group bg-card rounded-2xl border border-border overflow-hidden premium-shadow"
                                >
                                    <div className="relative aspect-[4/5] overflow-hidden">
                                        <Image
                                            src={item.image || "/placeholder.svg"}
                                            alt={item.name}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <button
                                            onClick={() => {
                                                removeFromWishlist(item.productId)
                                                toast.info("Removed from wishlist")
                                            }}
                                            className="absolute top-3 right-3 p-2 rounded-full bg-background/80 backdrop-blur-sm text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                    <div className="p-4">
                                        <Link href={`/products/${item.slug}`} className="block">
                                            <h3 className="font-semibold mb-1 hover:text-primary transition-colors line-clamp-1">
                                                {item.name}
                                            </h3>
                                            <p className="font-bold text-primary mb-4">
                                                {formatPrice(item.price)}
                                            </p>
                                        </Link>
                                        <Button
                                            onClick={() => handleMoveToCart(item)}
                                            className="w-full gap-2 rounded-xl"
                                        >
                                            <ShoppingBag className="h-4 w-4" />
                                            Add to Cart
                                        </Button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
