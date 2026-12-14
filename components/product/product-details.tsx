'use client'

import { ShoppingBag } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { toast } from 'sonner'
import { useCart } from '@/components/cart/cart-provider'
import { ColorPicker } from '@/components/product/color-swatches'
import { ProductGallery } from '@/components/product/product-gallery'
import { QuantityStepper } from '@/components/quantity-stepper'
import { getMaxLineQuantity } from '@/lib/cart'
import { buttonClasses } from '@/lib/button-styles'
import { COLORS, type ColorId } from '@/lib/colors'
import { formatEgp, formatNumber } from '@/lib/format'
import type { Product } from '@/lib/types'

export function ProductDetails({ product }: { product: Product }) {
  const router = useRouter()
  const { addItem } = useCart()
  const [selectedColorId, setSelectedColorId] = useState<ColorId>(product.availableColors[0])
  const [requestedQuantity, setRequestedQuantity] = useState(1)

  const maxQuantity = getMaxLineQuantity(product.availableStock)
  const isSoldOut = maxQuantity === 0
  const quantity = Math.min(requestedQuantity, Math.max(maxQuantity, 1))
  const totalPrice = product.price * quantity
  const hasDiscount = Boolean(product.originalPrice && product.originalPrice > product.price)
  const totalOriginalPrice = hasDiscount ? product.originalPrice! * quantity : null

  function addSelectionToCart() {
    addItem({ productId: product.id, colorId: selectedColorId, quantity, maxQuantity })
  }

  function handleAddToCart() {
    addSelectionToCart()
    toast.success(`تمت إضافة ${product.name} إلى السلة`, {
      action: { label: 'عرض السلة', onClick: () => router.push('/cart') },
    })
  }

  function handleOrderNow() {
    addSelectionToCart()
    router.push('/cart?checkout=open')
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
      <ProductGallery
        images={product.images}
        activeColorId={selectedColorId}
        onSelectColor={setSelectedColorId}
        productName={product.name}
      />

      <div className="flex flex-col gap-7">
        <div className="space-y-3">
          <h1 className="text-3xl font-extrabold leading-tight text-balance sm:text-4xl">{product.name}</h1>
          <div className="space-y-1">
            <div className="flex flex-wrap items-baseline gap-3">
              <p aria-live="polite" className="text-2xl font-extrabold text-primary tabular-nums">
                {formatEgp(totalPrice)}
              </p>
              {totalOriginalPrice !== null && (
                <p className="text-base font-medium text-muted-foreground line-through tabular-nums">
                  {formatEgp(totalOriginalPrice)}
                </p>
              )}
              {hasDiscount && (product.discountPercent ?? 0) > 0 && (
                <span className="rounded-full bg-danger/10 px-2.5 py-0.5 text-xs font-bold text-danger">
                  خصم {formatNumber(product.discountPercent!)}%
                </span>
              )}
            </div>
            {quantity > 1 && (
              <p className="text-sm text-muted-foreground">سعر القطعة: {formatEgp(product.price)}</p>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-bold">
            اللون: <span className="font-normal text-muted-foreground">{COLORS[selectedColorId].name}</span>
          </p>
          <ColorPicker
            colorIds={product.availableColors}
            selectedId={selectedColorId}
            onSelect={setSelectedColorId}
          />
        </div>

        <div className="space-y-3">
          <p className="font-bold">الكمية</p>
          <div className="flex flex-wrap items-center gap-4">
            <QuantityStepper
              value={quantity}
              max={Math.max(maxQuantity, 1)}
              onChange={setRequestedQuantity}
              label={product.name}
            />
            {quantity > 1 && (
              <p className="text-sm font-bold text-muted-foreground">
                الإجمالي: <span className="text-foreground tabular-nums">{formatEgp(totalPrice)}</span>
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isSoldOut}
            className={buttonClasses({ size: 'lg', fullWidth: true })}
          >
            <ShoppingBag aria-hidden="true" className="size-5" />
            أضف إلى السلة
          </button>
          <button
            type="button"
            onClick={handleOrderNow}
            disabled={isSoldOut}
            className={buttonClasses({ variant: 'secondary', size: 'lg', fullWidth: true })}
          >
            اطلب الآن
          </button>
        </div>

        {isSoldOut && (
          <p role="status" className="text-sm font-bold text-danger">
            هذا المنتج غير متوفر حاليًا.
          </p>
        )}

        {product.description && (
          <section aria-labelledby="description-title" className="space-y-3 border-t border-border pt-6">
            <h2 id="description-title" className="text-lg font-extrabold">
              الوصف
            </h2>
            <p className="leading-relaxed text-muted-foreground">{product.description}</p>
          </section>
        )}
      </div>
    </div>
  )
}
