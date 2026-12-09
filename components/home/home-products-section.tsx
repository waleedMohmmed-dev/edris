'use client'

import Link from 'next/link'
import { ProductGrid } from '@/components/product/product-grid'
import { SectionHeading } from '@/components/section-heading'
import { useCatalogProducts } from '@/hooks/use-catalog-products'
import { buttonClasses } from '@/lib/button-styles'
import type { Product } from '@/lib/types'

export function HomeProductsSection({
  initialProducts,
  initialVersion,
  limit,
}: {
  initialProducts: readonly Product[]
  initialVersion: string
  limit: number
}) {
  const products = useCatalogProducts(initialProducts, initialVersion)
  const featuredProducts = products.slice(0, limit)

  if (featuredProducts.length === 0) return null

  return (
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
  )
}
