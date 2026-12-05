import type { Metadata } from 'next'
import Link from 'next/link'
import { BrandIntro } from '@/components/home/brand-intro'
import { HeroSection } from '@/components/home/hero-section'
import { ProductGrid } from '@/components/product/product-grid'
import { SectionHeading } from '@/components/section-heading'
import { buttonClasses } from '@/lib/button-styles'
import { getProducts } from '@/lib/catalog'

export const metadata: Metadata = {
  title: 'الرئيسية',
  description: 'تسوّق ملايات وألحفة وبطاطين وكوفرتات ومنسوجات منزلية من إدريس للمفروشات.',
}

export default async function HomePage() {
  const products = await getProducts()
  const bestSellers = products.filter((product) => product.isBestSeller).slice(0, 4)

  return (
    <>
      <HeroSection />

      <section aria-labelledby="best-sellers-title" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:pt-20">
        <SectionHeading id="best-sellers-title" title="الأكثر طلبًا" description="منتجات يختارها عملاؤنا كثيرًا.">
          <Link href="/best-sellers" className={buttonClasses({ variant: 'ghost' })}>
            عرض الكل
          </Link>
        </SectionHeading>
        <div className="mt-8">
          <ProductGrid products={bestSellers} priorityCount={2} />
        </div>
      </section>

      <BrandIntro />
    </>
  )
}
