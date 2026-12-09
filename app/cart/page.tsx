import type { Metadata } from 'next'
import { CartView } from '@/components/cart/cart-view'
import { SectionHeading } from '@/components/section-heading'
import { getCatalogVersionServer, getProducts } from '@/lib/catalog'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'سلة التسوق',
  description: 'راجع منتجاتك وأكمل بيانات طلبك.',
}

export default async function CartPage() {
  const [products, catalogVersion] = await Promise.all([getProducts(), getCatalogVersionServer()])

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:py-14">
      <SectionHeading id="cart-title" title="سلة التسوق" />
      <CartView products={products} initialVersion={catalogVersion} />
    </div>
  )
}
