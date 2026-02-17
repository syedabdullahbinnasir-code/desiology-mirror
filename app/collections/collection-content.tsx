"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { SlidersHorizontal, X, ChevronDown, ChevronRight } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { products, categories } from "@/lib/products"

const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "newest", label: "Newest" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "best-selling", label: "Best Selling" },
]

const colorOptions = [
    { value: "gold", label: "Gold", hex: "#B8860B" },
    { value: "black", label: "Black", hex: "#1A1412" },
    { value: "brown", label: "Brown", hex: "#8B4513" },
    { value: "cream", label: "Cream", hex: "#F5EDE4" },
    { value: "maroon", label: "Maroon", hex: "#800020" },
    { value: "multi", label: "Multi-Color", hex: "linear-gradient(135deg, #B8860B, #8B4513, #D4A574)" },
]

const sizeOptions = ["36", "37", "38", "39", "40", "41", "42"]

const priceRanges = [
    { value: "0-1500", label: "Under PKR 1,500" },
    { value: "1500-3000", label: "PKR 1,500 - 3,000" },
    { value: "3000-5000", label: "PKR 3,000 - 5,000" },
    { value: "5000-plus", label: "PKR 5,000+" },
]

export function CollectionContent() {
    const searchParams = useSearchParams()
    const tagFilter = searchParams.get("tag")

    const [sortBy, setSortBy] = useState("featured")
    const [selectedColors, setSelectedColors] = useState<string[]>([])
    const [selectedSizes, setSelectedSizes] = useState<string[]>([])
    const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([])
    const [selectedCategories, setSelectedCategories] = useState<string[]>([])
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

    const [categoryOpen, setCategoryOpen] = useState(true)
    const [colorOpen, setColorOpen] = useState(true)
    const [sizeOpen, setSizeOpen] = useState(true)
    const [priceOpen, setPriceOpen] = useState(true)

    const filteredProducts = useMemo(() => {
        let filtered = [...products]
        console.log("Total products loaded:", products.length)

        // Filter by tag from URL
        if (tagFilter) {
            // Case-insensitive check and ensure tags array exists
            filtered = filtered.filter(p => p.tags && p.tags.some(t => t.toLowerCase() === tagFilter.toLowerCase()))
        }

        // Filter by categories
        if (selectedCategories.length > 0) {
            filtered = filtered.filter(p => selectedCategories.includes(p.category.toLowerCase()))
        }

        // Filter by color
        if (selectedColors.length > 0) {
            filtered = filtered.filter(p =>
                p.colors && p.colors.some(c => selectedColors.includes(c.toLowerCase()))
            )
        }

        // Filter by size
        if (selectedSizes.length > 0) {
            filtered = filtered.filter(p =>
                p.sizes.some(s => selectedSizes.includes(s.size.toString()) && s.available)
            )
        }

        // Filter by price
        if (selectedPriceRanges.length > 0) {
            filtered = filtered.filter(p => {
                const price = p.salePrice || p.price
                return selectedPriceRanges.some(range => {
                    if (range === "0-1500") return price < 1500
                    if (range === "1500-3000") return price >= 1500 && price < 3000
                    if (range === "3000-5000") return price >= 3000 && price < 5000
                    if (range === "5000-plus") return price >= 5000
                    return true
                })
            })
        }

        // Sort
        switch (sortBy) {
            case "newest":
                filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
                break
            case "price-low":
                filtered.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price))
                break
            case "price-high":
                filtered.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price))
                break
            case "best-selling":
                filtered.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0))
                break
            default:
                filtered.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0))
        }

        return filtered
    }, [sortBy, selectedColors, selectedSizes, selectedPriceRanges, selectedCategories, tagFilter])

    const toggleCategory = (category: string) => {
        setSelectedCategories(prev =>
            prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
        )
    }

    const toggleColor = (color: string) => {
        setSelectedColors(prev =>
            prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
        )
    }

    const toggleSize = (size: string) => {
        setSelectedSizes(prev =>
            prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
        )
    }

    const togglePriceRange = (range: string) => {
        setSelectedPriceRanges(prev =>
            prev.includes(range) ? prev.filter(r => r !== range) : [...prev, range]
        )
    }

    const clearAllFilters = () => {
        setSelectedCategories([])
        setSelectedColors([])
        setSelectedSizes([])
        setSelectedPriceRanges([])
    }

    const activeFilterCount = selectedCategories.length + selectedColors.length + selectedSizes.length + selectedPriceRanges.length

    const FilterContent = () => (
        <div className="space-y-6">
            {activeFilterCount > 0 && (
                <div className="flex items-center justify-between pb-4 border-b border-border">
                    <span className="text-sm text-muted-foreground">{activeFilterCount} filters applied</span>
                    <Button variant="ghost" size="sm" onClick={clearAllFilters} className="text-primary hover:text-primary/80">
                        Clear all
                    </Button>
                </div>
            )}

            {/* Categories Filter */}
            <Collapsible open={categoryOpen} onOpenChange={setCategoryOpen}>
                <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
                    <span className="font-medium">Category</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${categoryOpen ? "rotate-180" : ""}`} />
                </CollapsibleTrigger>
                <CollapsibleContent className="pt-4">
                    <div className="space-y-3">
                        {categories.map((cat) => (
                            <div key={cat.slug} className="flex items-center space-x-3">
                                <Checkbox
                                    id={`cat-${cat.slug}`}
                                    checked={selectedCategories.includes(cat.slug)}
                                    onCheckedChange={() => toggleCategory(cat.slug)}
                                />
                                <Label htmlFor={`cat-${cat.slug}`} className="text-sm cursor-pointer">
                                    {cat.name}
                                </Label>
                            </div>
                        ))}
                    </div>
                </CollapsibleContent>
            </Collapsible>

            {/* Color Filter */}
            <Collapsible open={colorOpen} onOpenChange={setColorOpen}>
                <CollapsibleTrigger className="flex items-center justify-between w-full py-2 border-t border-border pt-4">
                    <span className="font-medium">Color</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${colorOpen ? "rotate-180" : ""}`} />
                </CollapsibleTrigger>
                <CollapsibleContent className="pt-4">
                    <div className="flex flex-wrap gap-3">
                        {colorOptions.map((color) => (
                            <button
                                key={color.value}
                                onClick={() => toggleColor(color.value)}
                                className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColors.includes(color.value)
                                    ? "border-primary scale-110"
                                    : "border-transparent hover:border-muted-foreground/30"
                                    }`}
                                style={{
                                    background: color.hex.includes("gradient") ? color.hex : color.hex
                                }}
                                title={color.label}
                            />
                        ))}
                    </div>
                </CollapsibleContent>
            </Collapsible>

            {/* Size Filter */}
            <Collapsible open={sizeOpen} onOpenChange={setSizeOpen}>
                <CollapsibleTrigger className="flex items-center justify-between w-full py-2 border-t border-border pt-4">
                    <span className="font-medium">Size</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${sizeOpen ? "rotate-180" : ""}`} />
                </CollapsibleTrigger>
                <CollapsibleContent className="pt-4">
                    <div className="flex flex-wrap gap-2">
                        {sizeOptions.map((size) => (
                            <button
                                key={size}
                                onClick={() => toggleSize(size)}
                                className={`w-10 h-10 rounded-lg border text-sm font-medium transition-all ${selectedSizes.includes(size)
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border hover:border-primary"
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </CollapsibleContent>
            </Collapsible>

            {/* Price Filter */}
            <Collapsible open={priceOpen} onOpenChange={setPriceOpen}>
                <CollapsibleTrigger className="flex items-center justify-between w-full py-2 border-t border-border pt-4">
                    <span className="font-medium">Price</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${priceOpen ? "rotate-180" : ""}`} />
                </CollapsibleTrigger>
                <CollapsibleContent className="pt-4">
                    <div className="space-y-3">
                        {priceRanges.map((range) => (
                            <div key={range.value} className="flex items-center space-x-3">
                                <Checkbox
                                    id={range.value}
                                    checked={selectedPriceRanges.includes(range.value)}
                                    onCheckedChange={() => togglePriceRange(range.value)}
                                />
                                <Label htmlFor={range.value} className="text-sm cursor-pointer">
                                    {range.label}
                                </Label>
                            </div>
                        ))}
                    </div>
                </CollapsibleContent>
            </Collapsible>
        </div>
    )

    return (
        <div className="container mx-auto px-4">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm mb-8">
                <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                    Home
                </Link>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                <span className="text-foreground font-medium">
                    {tagFilter ? `${tagFilter.charAt(0).toUpperCase() + tagFilter.slice(1)} Collection` : "Collections"}
                </span>
            </nav>

            {/* Page Header */}
            <div className="mb-12">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-serif text-4xl md:text-5xl font-bold mb-4"
                >
                    {tagFilter ? `${tagFilter.charAt(0).toUpperCase() + tagFilter.slice(1)} Collection` : "All Collections"}
                </motion.h1>
                <p className="text-muted-foreground text-lg max-w-2xl">
                    Explore our complete collection of handcrafted traditional Pakistani footwear.
                </p>
            </div>

            {/* Toolbar */}
            <div className="flex items-center justify-between gap-4 mb-8 pb-6 border-b border-border">
                <div className="flex items-center gap-4">
                    {/* Mobile Filter Button */}
                    <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                        <SheetTrigger asChild>
                            <Button variant="outline" className="lg:hidden gap-2 bg-transparent">
                                <SlidersHorizontal className="h-4 w-4" />
                                Filters
                                {activeFilterCount > 0 && (
                                    <span className="ml-1 px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
                                        {activeFilterCount}
                                    </span>
                                )}
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-80">
                            <SheetHeader>
                                <SheetTitle>Filters</SheetTitle>
                            </SheetHeader>
                            <div className="mt-6">
                                <FilterContent />
                            </div>
                        </SheetContent>
                    </Sheet>

                    <p className="text-sm text-muted-foreground hidden sm:block">
                        {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
                    </p>
                </div>

                <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                        {sortOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="flex gap-12 pb-16">
                {/* Desktop Sidebar Filters */}
                <aside className="hidden lg:block w-64 flex-shrink-0">
                    <div className="sticky top-24">
                        <h2 className="font-serif text-xl font-semibold mb-6">Filters</h2>
                        <FilterContent />
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    {/* Active Filters */}
                    <AnimatePresence>
                        {(activeFilterCount > 0 || tagFilter) && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="flex flex-wrap gap-2 mb-6"
                            >
                                {tagFilter && (
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        className="gap-1"
                                        onClick={() => {
                                            const params = new URLSearchParams(searchParams.toString())
                                            params.delete("tag")
                                            window.history.pushState(null, "", `?${params.toString()}`)
                                        }}
                                    >
                                        Tag: {tagFilter}
                                        <X className="h-3 w-3" />
                                    </Button>
                                )}
                                {selectedCategories.map((cat) => (
                                    <Button
                                        key={cat}
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => toggleCategory(cat)}
                                        className="gap-1"
                                    >
                                        {categories.find(c => c.slug === cat)?.name}
                                        <X className="h-3 w-3" />
                                    </Button>
                                ))}
                                {selectedColors.map((color) => (
                                    <Button
                                        key={color}
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => toggleColor(color)}
                                        className="gap-1"
                                    >
                                        {colorOptions.find(c => c.value === color)?.label}
                                        <X className="h-3 w-3" />
                                    </Button>
                                ))}
                                {selectedSizes.map((size) => (
                                    <Button
                                        key={size}
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => toggleSize(size)}
                                        className="gap-1"
                                    >
                                        Size {size}
                                        <X className="h-3 w-3" />
                                    </Button>
                                ))}
                                {selectedPriceRanges.map((range) => (
                                    <Button
                                        key={range}
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => togglePriceRange(range)}
                                        className="gap-1"
                                    >
                                        {priceRanges.find(r => r.value === range)?.label}
                                        <X className="h-3 w-3" />
                                    </Button>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                            {filteredProducts.map((product, index) => (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <ProductCard product={product} />
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <p className="text-lg text-muted-foreground mb-4">No products found matching your filters.</p>
                            <Button onClick={clearAllFilters}>Clear all filters</Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
