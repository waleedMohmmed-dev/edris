import { ProductCard } from '@/components/product/product-card'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'

export function ProductGrid({
  products,
  priorityCount = 0,
  columns = 4,
}: {
  products: readonly Product[]
  priorityCount?: number
  columns?: 3 | 4
}) {
  return (
    <ul
      className={cn(
        'grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3',
        columns === 4 && 'lg:grid-cols-4',
      )}
    >
      {products.map((product, index) => (
        <li key={product.id} className="min-w-0">
          <ProductCard product={product} priority={index < priorityCount} />
        </li>
      ))}
    </ul>
  )
}
