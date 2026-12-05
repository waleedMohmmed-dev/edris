'use client'

import { ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { toast } from 'sonner'
import { useCart } from '@/components/cart/cart-provider'
import { ColorDots } from '@/components/product/color-swatches'
import { ProductImage } from '@/components/product/product-image'
import { RatingStars } from '@/components/product/rating-stars'
import { getMaxLineQuantity } from '@/lib/cart'
import { buttonClasses } from '@/lib/button-styles'
import { formatEgp } from '@/lib/format'
import type { Product } from '@/lib/types'

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { addItem } = useCart()
  const cover = product.images[0]
  const productHref = `/products/${product.slug}`
  const maxQuantity = getMaxLineQuantity(product.availableStock)
  const isSoldOut = maxQuantity === 0

  function handleAddToCart() {
    addItem({
      productId: product.id,
      colorId: product.availableColors[0],
      quantity: 1,
      maxQuantity,
    })
    toast.success(`تمت إضافة ${product.name} إلى السلة`)
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-shadow duration-300 hover:shadow-md">
      <Link
        href={productHref}
        className="relative block aspect-square overflow-hidden bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <ProductImage
          src={cover.src}
          alt={cover.alt}
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          priority={priority}
          className="transition-transform duration-500 group-hover:scale-105"
        />
        {product.isNew && (
          <span className="absolute start-3 top-3 rounded-full bg-background px-3 py-1 text-xs font-bold text-primary shadow-sm">
            جديد
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <Link
          href={productHref}
          className="line-clamp-2 font-bold leading-snug text-foreground transition-colors hover:text-primary"
        >
          {product.name}
        </Link>

        <div className="flex items-center justify-between gap-2">
          {product.rating > 0 && <RatingStars rating={product.rating} />}
          <ColorDots colorIds={product.availableColors} />
        </div>

        <p className="mt-auto text-lg font-extrabold text-foreground">{formatEgp(product.price)}</p>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isSoldOut}
            className={buttonClasses({ fullWidth: true })}
          >
            <ShoppingBag aria-hidden="true" className="size-4" />
            {isSoldOut ? 'غير متوفر' : 'أضف إلى السلة'}
          </button>
          <Link href={productHref} className={buttonClasses({ variant: 'outline', fullWidth: true })}>
            التفاصيل
          </Link>
        </div>
      </div>
    </article>
  )
}
