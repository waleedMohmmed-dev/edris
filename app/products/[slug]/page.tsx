import { ChevronLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProductDetails } from '@/components/product/product-details'
import { ProductGrid } from '@/components/product/product-grid'
import { SectionHeading } from '@/components/section-heading'
import { getProductBySlug, getProducts } from '@/lib/catalog'

export const revalidate = 60

type ProductPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) return { title: 'المنتج غير موجود' }

  const cover = product.images[0]
  const description =
    product.description || `${product.name} - متوفر لدى إدريس للمفروشات للطلب المباشر عبر واتساب.`

  return {
    title: product.name,
    description,
    openGraph: {
      title: product.name,
      description,
      ...(cover?.src ? { images: [{ url: cover.src, alt: cover.alt }] } : {}),
    },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) notFound()

  const products = await getProducts()
  const related = products.filter((candidate) => candidate.id !== product.id).slice(0, 4)

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:py-14">
      <nav aria-label="مسار الصفحة">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <li>
            <Link href="/" className="hover:text-primary">
              الرئيسية
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronLeft className="size-4" />
          </li>
          <li>
            <Link href="/products" className="hover:text-primary">
              جميع المنتجات
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronLeft className="size-4" />
          </li>
          <li aria-current="page" className="font-bold text-foreground">
            {product.name}
          </li>
        </ol>
      </nav>

      <ProductDetails product={product} />

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="space-y-8">
          <SectionHeading id="related-title" title="منتجات مشابهة" />
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  )
}
