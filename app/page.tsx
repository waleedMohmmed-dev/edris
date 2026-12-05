import type { Metadata } from 'next'
import Link from 'next/link'
import { BrandIntro } from '@/components/home/brand-intro'
import { HeroSection } from '@/components/home/hero-section'
import { ProductGrid } from '@/components/product/product-grid'
import { SectionHeading } from '@/components/section-heading'
import { buttonClasses } from '@/lib/button-styles'
import { getProducts } from '@/lib/catalog'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'الرئيسية',
  description: 'تسوّق ملايات وألحفة وبطاطين وكوفرتات ومنسوجات منزلية من إدريس للمفروشات.',
}

const HOME_PRODUCTS_LIMIT = 6

export default async function HomePage() {
  const products = await getProducts()
  const featuredProducts = products.slice(0, HOME_PRODUCTS_LIMIT)

  return (
    <>
      <HeroSection />

      {featuredProducts.length > 0 && (
        <section aria-labelledby="home-products-title" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:pt-20">
          <SectionHeading
            id="home-products-title"
            title="تشكيلة منتجاتنا"
            description="أحدث المفروشات المتوفرة حاليًا للطلب المباشر."
          >
            <Link href="/products" className={buttonClasses({ variant: 'outline' })}>
              عرض جميع المنتجات
            </Link>
          </SectionHeading>
          <div className="mt-8">
            <ProductGrid products={featuredProducts} priorityCount={3} columns={3} />
          </div>
        </section>
      )}

      <BrandIntro />
    </>
  )
}
