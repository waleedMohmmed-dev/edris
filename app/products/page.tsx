import type { Metadata } from 'next'
import { ProductBrowser } from '@/components/products/product-browser'
import { SectionHeading } from '@/components/section-heading'
import { getProducts } from '@/lib/catalog'
import { SORT_OPTIONS, type ProductFilters, type SortKey } from '@/lib/product-query'

export const metadata: Metadata = {
  title: 'جميع المنتجات',
  description: 'تصفح كل منتجات إدريس للمفروشات، وفلترها حسب السعر واللون والتقييم.',
}

type ProductsPageProps = {
  searchParams: Promise<{ q?: string; sort?: string }>
}

function toSortKey(value: string | undefined): SortKey | undefined {
  return SORT_OPTIONS.find((option) => option.value === value)?.value
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams
  const products = await getProducts()

  const initialFilters: Partial<ProductFilters> = {
    query: params.q?.slice(0, 100) ?? '',
    sort: toSortKey(params.sort) ?? 'popular',
  }
  const browserKey = `${initialFilters.query}|${initialFilters.sort}`

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:py-14">
      <SectionHeading id="products-title" title="جميع المنتجات" description="ابحث وفلتر لتجد ما يناسب بيتك." />
      <ProductBrowser key={browserKey} products={products} initialFilters={initialFilters} />
    </div>
  )
}
