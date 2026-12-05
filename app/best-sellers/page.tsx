import type { Metadata } from 'next'
import { ProductGrid } from '@/components/product/product-grid'
import { SectionHeading } from '@/components/section-heading'
import { getProducts } from '@/lib/catalog'

export const metadata: Metadata = {
  title: 'الأكثر طلبًا',
  description: 'أكثر منتجات إدريس للمفروشات طلبًا من عملائنا.',
}

export default async function BestSellersPage() {
  const products = await getProducts()
  const bestSellers = products
    .filter((product) => product.isBestSeller)
    .sort((a, b) => b.popularity - a.popularity)

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:py-14">
      <SectionHeading
        id="best-sellers-heading"
        title="الأكثر طلبًا"
        description="المنتجات التي يفضلها عملاؤنا أكثر من غيرها."
      />
      <ProductGrid products={bestSellers} />
    </div>
  )
}
