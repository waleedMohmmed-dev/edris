'use client'

import { Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/components/cart/cart-provider'
import { QuantityStepper } from '@/components/quantity-stepper'
import { getCartLineKey, getMaxLineQuantity, type CartItem } from '@/lib/cart'
import { COLORS } from '@/lib/colors'
import { formatEgp } from '@/lib/format'
import type { Product } from '@/lib/types'

export function CartLineItem({ item, product }: { item: CartItem; product: Product }) {
  const { updateQuantity, removeItem } = useCart()
  const lineKey = getCartLineKey(item)
  const maxQuantity = getMaxLineQuantity(product.availableStock)
  const image = product.images.find((image) => image.colorId === item.colorId) ?? product.images[0]
  const colorName = COLORS[item.colorId].name
  const productHref = `/products/${product.slug}`

  return (
    <li className="flex gap-4 py-5 sm:gap-6">
      <Link
        href={productHref}
        className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-muted sm:size-28"
      >
        <Image src={image.src} alt={image.alt} fill sizes="112px" className="object-cover" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <Link href={productHref} className="line-clamp-2 font-bold leading-snug hover:text-primary">
              {product.name}
            </Link>
            <p className="text-sm text-muted-foreground">اللون: {colorName}</p>
            <div className="flex flex-wrap items-baseline gap-2">
              <p className="text-sm font-bold text-primary tabular-nums">{formatEgp(product.price)}</p>
              {product.originalPrice && product.originalPrice > product.price && (
                <p className="text-xs text-muted-foreground line-through tabular-nums">
                  {formatEgp(product.originalPrice)}
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => removeItem(lineKey)}
            aria-label={`حذف ${product.name} من السلة`}
            className="flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Trash2 aria-hidden="true" className="size-4" />
          </button>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3">
          <QuantityStepper
            value={item.quantity}
            max={Math.max(maxQuantity, 1)}
            onChange={(quantity) => updateQuantity(lineKey, quantity, maxQuantity)}
            label={product.name}
          />
          <p className="font-extrabold">{formatEgp(product.price * item.quantity)}</p>
        </div>
      </div>
    </li>
  )
}
