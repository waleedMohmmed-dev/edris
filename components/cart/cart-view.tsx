'use client'

import { ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { toast } from 'sonner'
import { useCart } from '@/components/cart/cart-provider'
import { CartLineItem } from '@/components/cart/cart-line-item'
import { CustomerForm } from '@/components/cart/customer-form'
import { EmptyState } from '@/components/empty-state'
import { useCatalogProducts } from '@/hooks/use-catalog-products'
import { buttonClasses } from '@/lib/button-styles'
import { COLORS } from '@/lib/colors'
import { EMPTY_CUSTOMER, validateCustomer, type CustomerDetails, type CustomerErrors, type CustomerField } from '@/lib/checkout'
import { formatEgp, formatNumber } from '@/lib/format'
import { buildOrderMessage, getWhatsAppUrl, type OrderLine } from '@/lib/whatsapp'
import type { Product } from '@/lib/types'

export function CartView({
  products,
  initialVersion = '',
}: {
  products: readonly Product[]
  initialVersion?: string
}) {
  const syncedProducts = useCatalogProducts(products, initialVersion)
  const { items, itemCount } = useCart()
  const [customer, setCustomer] = useState<CustomerDetails>(EMPTY_CUSTOMER)
  const [errors, setErrors] = useState<CustomerErrors>({})

  const lines = items
    .map((item) => {
      const product = syncedProducts.find((candidate) => candidate.id === item.productId)
      return product ? { item, product } : null
    })
    .filter((line): line is { item: (typeof items)[number]; product: Product } => line !== null)

  const total = lines.reduce((sum, { item, product }) => sum + product.price * item.quantity, 0)

  if (lines.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="سلة التسوق فارغة"
        description="أضف بعض المنتجات لتبدأ طلبك."
      >
        <Link href="/products" className={buttonClasses({ size: 'lg' })}>
          تصفح المنتجات
        </Link>
      </EmptyState>
    )
  }

  function handleFieldChange(field: CustomerField, value: string) {
    setCustomer((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function handleSubmit() {
    const nextErrors = validateCustomer(customer)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      toast.error('يرجى تصحيح الحقول المظللة قبل إرسال الطلب')
      return
    }

    const orderLines: OrderLine[] = lines.map(({ item, product }) => ({
      productName: product.name,
      colorName: COLORS[item.colorId].name,
      quantity: item.quantity,
      unitPrice: product.price,
    }))
    const message = buildOrderMessage(customer, orderLines)
    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
    toast.success('تم فتح واتساب لإرسال طلبك')
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-12">
      <section aria-labelledby="cart-items-title" className="min-w-0 space-y-4">
        <h2 id="cart-items-title" className="text-xl font-extrabold">
          المنتجات ({formatNumber(itemCount)})
        </h2>
        <ul className="divide-y divide-border border-y border-border">
          {lines.map(({ item, product }) => (
            <CartLineItem key={`${item.productId}:${item.colorId}`} item={item} product={product} />
          ))}
        </ul>
      </section>

      <aside aria-labelledby="order-summary-title" className="space-y-8 lg:sticky lg:top-28 lg:self-start">
        <div className="space-y-4 rounded-2xl border border-border bg-surface p-6">
          <h2 id="order-summary-title" className="text-xl font-extrabold">
            ملخص الطلب
          </h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">عدد القطع</dt>
              <dd className="font-bold">{formatNumber(itemCount)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-border pt-3 text-base">
              <dt className="font-bold">الإجمالي</dt>
              <dd className="font-extrabold">{formatEgp(total)}</dd>
            </div>
          </dl>
        </div>

        <div className="space-y-5">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold">بيانات التوصيل</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              يتم تأكيد الطلب والدفع عبر واتساب مع فريق إدريس للمفروشات.
            </p>
          </div>
          <CustomerForm values={customer} errors={errors} onChange={handleFieldChange} onSubmit={handleSubmit} />
        </div>
      </aside>
    </div>
  )
}
