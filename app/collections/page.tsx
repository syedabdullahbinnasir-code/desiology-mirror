import { Suspense } from 'react'
import { AnnouncementBar } from '@/components/announcement-bar'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CollectionContent } from './collection-content'

export const metadata = {
  title: 'All Collections',
  description: 'Browse our complete collection of handcrafted Khussas, Kolhapuris, Sandals, Sliders and more.',
}

export default function CollectionsPage() {
  return (
    <>
      <Header />
      <main className="pt-36 lg:pt-44">
        <Suspense fallback={<CollectionLoading />}>
          <CollectionContent />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

function CollectionLoading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="animate-pulse">
        <div className="h-10 w-64 bg-muted rounded mb-4" />
        <div className="h-6 w-96 bg-muted rounded mb-8" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="space-y-4">
              <div className="aspect-[4/5] bg-muted rounded-2xl" />
              <div className="h-4 w-3/4 bg-muted rounded" />
              <div className="h-4 w-1/2 bg-muted rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
