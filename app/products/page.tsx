import type { Metadata } from 'next'
import { ProductBrowser } from '@/components/products/product-browser'
import { SectionHeading } from '@/components/section-heading'
import { getCatalogVersionServer, getProducts } from '@/lib/catalog'
import type { ProductFilters } from '@/lib/product-query'

export const metadata: Metadata = {
  title: 'جميع المنتجات',
  description: 'تصفح كل منتجات إدريس للمفروشات وابحث عن ما يناسب بيتك.',
}

type ProductsPageProps = {
  searchParams: Promise<{ q?: string }>
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const [params, products, catalogVersion] = await Promise.all([
    searchParams,
    getProducts(),
    getCatalogVersionServer(),
  ])

  const initialFilters: Partial<ProductFilters> = {
    query: params.q?.slice(0, 100) ?? '',
  }
  const browserKey = initialFilters.query ?? ''

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:py-14">
      <SectionHeading id="products-title" title="جميع المنتجات" description="ابحث لتجد ما يناسب بيتك." />
      <ProductBrowser
        key={browserKey}
        products={products}
        initialVersion={catalogVersion}
        initialFilters={initialFilters}
      />
    </div>
  )
}
