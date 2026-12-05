'use client'

import { Search, SearchX, X } from 'lucide-react'
import { useId, useMemo, useState } from 'react'
import { EmptyState } from '@/components/empty-state'
import { ProductGrid } from '@/components/product/product-grid'
import { buttonClasses } from '@/lib/button-styles'
import { formatNumber } from '@/lib/format'
import {
  DEFAULT_FILTERS,
  filterProducts,
  PAGE_SIZE,
  type ProductFilters,
} from '@/lib/product-query'
import type { Product } from '@/lib/types'

type ProductBrowserProps = {
  products: readonly Product[]
  initialFilters?: Partial<ProductFilters>
}

export function ProductBrowser({ products, initialFilters }: ProductBrowserProps) {
  const [filters, setFilters] = useState<ProductFilters>({ ...DEFAULT_FILTERS, ...initialFilters })
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const searchInputId = useId()

  const results = useMemo(() => filterProducts(products, filters), [products, filters])
  const visibleProducts = results.slice(0, visibleCount)

  const resultsLabel =
    results.length === products.length
      ? `عدد المنتجات: ${formatNumber(products.length)}`
      : `${formatNumber(results.length)} من أصل ${formatNumber(products.length)} منتج`

  function updateFilters(patch: Partial<ProductFilters>) {
    setFilters((current) => ({ ...current, ...patch }))
    setVisibleCount(PAGE_SIZE)
  }

  return (
    <div className="min-w-0 space-y-6">
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <label htmlFor={searchInputId} className="sr-only">
            ابحث في المنتجات
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
          />
          <input
            id={searchInputId}
            type="search"
            value={filters.query}
            onChange={(event) => updateFilters({ query: event.target.value })}
            placeholder="ابحث باسم المنتج أو الكود"
            className="h-12 w-full rounded-full border border-border bg-background ps-12 pe-12 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-search-cancel-button]:hidden"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => updateFilters({ query: '' })}
              aria-label="مسح البحث"
              className="absolute end-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>

        <p role="status" className="shrink-0 text-sm font-bold text-muted-foreground">
          {resultsLabel}
        </p>
      </div>

        {results.length === 0 ? (
          <EmptyState icon={SearchX} title="لا توجد منتجات مطابقة" description="جرّب تغيير كلمات البحث.">
            <button
              type="button"
              onClick={() => updateFilters({ query: '' })}
              className={buttonClasses({ variant: 'outline' })}
            >
              مسح البحث
            </button>
          </EmptyState>
        ) : (
          <ProductGrid products={visibleProducts} />
        )}

        {visibleCount < results.length && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              className={buttonClasses({ variant: 'outline', size: 'lg' })}
            >
              عرض المزيد
            </button>
          </div>
        )}
    </div>
  )
}
