import { Metadata } from "next"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { AnnouncementBar } from "@/components/announcement-bar"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Find answers to common questions about Desiology products, orders, shipping, returns, and more.",
}

const faqCategories = [
  {
    title: "Orders & Payment",
    faqs: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept Cash on Delivery (COD), credit/debit cards (Visa, Mastercard), JazzCash, Easypaisa, and bank transfers. All online payments are processed securely through our payment gateway."
      },
      {
        question: "How can I track my order?",
        answer: "Once your order is shipped, you will receive an SMS and email with tracking information. You can also track your order by logging into your account or contacting our customer support with your order number."
      },
      {
        question: "Can I modify or cancel my order after placing it?",
        answer: "You can modify or cancel your order within 2 hours of placing it by contacting our customer support. Once the order has been dispatched, modifications or cancellations are not possible."
      },
      {
        question: "Do you offer Cash on Delivery?",
        answer: "Yes, we offer Cash on Delivery (COD) across all major cities in Pakistan. COD orders are verified through a confirmation call before dispatch."
      },
    ]
  },
  {
    title: "Shipping & Delivery",
    faqs: [
      {
        question: "How long does delivery take?",
        answer: "Standard delivery takes 3-5 business days within Pakistan. For major cities like Karachi, Lahore, and Islamabad, delivery can be as fast as 2-3 days. Remote areas may take 5-7 business days."
      },
      {
        question: "Do you offer free shipping?",
        answer: "Yes! We offer free shipping on all orders above PKR 5,000. For orders below this amount, a flat shipping fee of PKR 250 applies."
      },
      {
        question: "Do you ship internationally?",
        answer: "Yes, we ship to UAE, UK, USA, Canada, and select other countries. International shipping typically takes 7-14 business days. Shipping charges vary based on destination and order weight."
      },
      {
        question: "What happens if I'm not home during delivery?",
        answer: "Our courier partner will attempt delivery up to 3 times. If all attempts fail, the package will be returned to our warehouse. You can also reschedule delivery by contacting the courier directly."
      },
    ]
  },
  {
    title: "Returns & Exchanges",
    faqs: [
      {
        question: "What is your return policy?",
        answer: "We offer a 7-day return policy for all unused items in their original packaging with tags attached. Items must be unworn and in the same condition as received. Custom orders are non-returnable."
      },
      {
        question: "How do I initiate a return or exchange?",
        answer: "Contact our customer support via email or WhatsApp with your order number and reason for return. We will provide you with a return shipping label and instructions."
      },
      {
        question: "How long does it take to process a refund?",
        answer: "Once we receive and inspect the returned item, refunds are processed within 5-7 business days. The refund will be credited to your original payment method."
      },
      {
        question: "Can I exchange for a different size?",
        answer: "Yes, size exchanges are free within Pakistan. Simply contact us with your order number and the new size you need. We will arrange for pickup and delivery of the exchange."
      },
    ]
  },
  {
    title: "Product Information",
    faqs: [
      {
        question: "Are your products handmade?",
        answer: "Yes, all our footwear is handcrafted by skilled artisans using traditional techniques passed down through generations. Each piece is unique and may have slight variations, which is a hallmark of authentic handmade products."
      },
      {
        question: "What materials do you use?",
        answer: "We use premium quality genuine leather, high-grade synthetic materials for vegan options, traditional embroidery threads, and authentic embellishments. All materials are ethically sourced."
      },
      {
        question: "How do I determine my size?",
        answer: "We provide a detailed size guide on each product page. Measure your foot length in centimeters and refer to our conversion chart. If you're between sizes, we recommend going up a size for khussas and down for kolhapuris."
      },
      {
        question: "How do I care for my khussas/kolhapuris?",
        answer: "Store in a cool, dry place away from direct sunlight. Clean with a soft, dry cloth. For leather items, apply leather conditioner periodically. Avoid exposure to water. Use shoe trees to maintain shape."
      },
    ]
  },
  {
    title: "Account & Privacy",
    faqs: [
      {
        question: "Do I need an account to place an order?",
        answer: "No, you can checkout as a guest. However, creating an account allows you to track orders, save addresses, view order history, and earn loyalty points on future purchases."
      },
      {
        question: "How is my personal information protected?",
        answer: "We use industry-standard SSL encryption to protect your data. We never share your personal information with third parties for marketing purposes. Please review our Privacy Policy for more details."
      },
      {
        question: "How do I delete my account?",
        answer: "You can request account deletion by contacting our customer support. Please note that order history and related data will be permanently removed."
      },
    ]
  },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-32 lg:pt-44 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm mb-8">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <span className="text-foreground font-medium">FAQ</span>
          </nav>

          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-balance">
              Frequently Asked Questions
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find answers to common questions about our products, orders, shipping, and more.
              Cannot find what you are looking for? Contact our support team.
            </p>
          </div>

          {/* FAQ Categories */}
          <div className="max-w-3xl mx-auto space-y-12">
            {faqCategories.map((category) => (
              <div key={category.title}>
                <h2 className="font-serif text-2xl font-bold mb-6">{category.title}</h2>
                <Accordion type="single" collapsible className="space-y-3">
                  {category.faqs.map((faq, index) => (
                    <AccordionItem
                      key={faq.question}
                      value={`${category.title}-${index}`}
                      className="border border-border rounded-lg px-4 data-[state=open]:bg-secondary/50"
                    >
                      <AccordionTrigger className="text-left hover:no-underline py-4">
                        <span className="font-medium pr-4">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-4">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="max-w-3xl mx-auto mt-16 text-center p-8 bg-secondary rounded-2xl">
            <h3 className="font-serif text-xl font-semibold mb-2">Still Have Questions?</h3>
            <p className="text-muted-foreground mb-6">
              Our customer support team is here to help you with any questions or concerns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button asChild variant="outline">
                <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer">
                  WhatsApp Support
                </a>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
