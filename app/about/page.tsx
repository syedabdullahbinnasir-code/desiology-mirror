import { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Award, Heart, Leaf, Users } from "lucide-react"
import { AnnouncementBar } from "@/components/announcement-bar"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Desiology - our story, mission, and commitment to preserving traditional Pakistani craftsmanship through handcrafted luxury footwear.",
}

const values = [
  {
    icon: Award,
    title: "Artisan Excellence",
    description: "Every pair is handcrafted by skilled artisans who have inherited generations of knowledge and expertise.",
  },
  {
    icon: Heart,
    title: "Cultural Heritage",
    description: "We preserve and celebrate the rich tradition of Pakistani footwear craftsmanship for future generations.",
  },
  {
    icon: Leaf,
    title: "Sustainable Practices",
    description: "We use ethically sourced materials and support fair trade practices in all our operations.",
  },
  {
    icon: Users,
    title: "Community First",
    description: "We empower local artisan communities by providing fair wages and safe working conditions.",
  },
]

const milestones = [
  { year: "2018", event: "Desiology founded in Lahore with a vision to preserve traditional craftsmanship" },
  { year: "2019", event: "Expanded our artisan network to 50+ skilled craftspeople" },
  { year: "2020", event: "Launched nationwide delivery across Pakistan" },
  { year: "2021", event: "Introduced our sustainable materials initiative" },
  { year: "2022", event: "Reached 10,000+ happy customers milestone" },
  { year: "2023", event: "Opened our flagship experience store in Karachi" },
  { year: "2024", event: "Launched international shipping to UAE, UK, and USA" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-32 pb-16 lg:pt-44">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          <div className="container mx-auto px-4 relative">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-primary font-medium mb-4">Our Story</p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
                Preserving Tradition, Crafting Excellence
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Desiology was born from a passion to preserve the rich heritage of traditional Pakistani footwear.
                We bridge the gap between age-old craftsmanship and contemporary elegance, bringing you
                handcrafted pieces that tell stories of cultural legacy.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-secondary">
                <Image
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                  alt="Artisan crafting traditional khussa"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                  From Humble Beginnings to Heritage Keepers
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Founded in 2018 in the heart of Lahore, Desiology started as a small workshop
                    dedicated to reviving the art of traditional Pakistani footwear. Our founder,
                    inspired by her grandmother&apos;s collection of vintage khussas, envisioned a brand
                    that would honor the past while embracing the future.
                  </p>
                  <p>
                    Today, we work with over 50 skilled artisans across Punjab, each bringing their
                    unique expertise to create footwear that is not just worn, but cherished. Every
                    stitch, every embellishment, and every design element carries the weight of
                    generations of knowledge.
                  </p>
                  <p>
                    Our mission goes beyond commerce. We are committed to preserving these ancient
                    crafts, supporting artisan families, and introducing the world to the beauty
                    of Pakistani heritage footwear.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                These principles guide everything we do, from sourcing materials to delivering
                your order.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <div key={value.title} className="bg-card rounded-xl p-6 border border-border">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Our Journey</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                From a small workshop to a beloved brand, here&apos;s how we&apos;ve grown.
              </p>
            </div>
            <div className="max-w-3xl mx-auto">
              <div className="relative">
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />
                <div className="space-y-8">
                  {milestones.map((milestone, index) => (
                    <div key={milestone.year} className={`relative flex gap-6 md:gap-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                      <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                        <div className="bg-card border border-border rounded-lg p-4 ml-10 md:ml-0">
                          <span className="text-primary font-bold">{milestone.year}</span>
                          <p className="text-muted-foreground text-sm mt-1">{milestone.event}</p>
                        </div>
                      </div>
                      <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full -translate-x-1 md:-translate-x-1.5 mt-5" />
                      <div className="flex-1 hidden md:block" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                  Meet Our Artisans
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Behind every pair of Desiology footwear is a skilled artisan with years of
                    experience. Our craftspeople come from families where the art of shoemaking
                    has been passed down for generations.
                  </p>
                  <p>
                    We believe in fair compensation and safe working environments. Each artisan
                    receives above-market wages, healthcare support, and opportunities for skill
                    development.
                  </p>
                  <p>
                    When you choose Desiology, you are not just buying footwear - you are supporting
                    a community and helping preserve a cultural legacy.
                  </p>
                </div>
                <Button asChild className="mt-6">
                  <Link href="/collections/all">
                    Shop Their Creations
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-square rounded-xl overflow-hidden bg-muted">
                  <Image
                    src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80"
                    alt="Artisan at work"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square rounded-xl overflow-hidden bg-muted mt-8">
                  <Image
                    src="https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400&q=80"
                    alt="Handcrafted details"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                Experience the Desiology Difference
              </h2>
              <p className="text-muted-foreground mb-8">
                Discover footwear that carries the soul of Pakistani craftsmanship.
                Each pair is a testament to tradition, quality, and artistry.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                  <Link href="/collections/all">
                    Explore Collection
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/contact">
                    Get in Touch
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
