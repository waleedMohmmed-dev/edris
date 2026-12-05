'use client'

import { Search, SearchX, X } from 'lucide-react'
import { useId, useMemo, useState } from 'react'
import { EmptyState } from '@/components/empty-state'
import { ProductGrid } from '@/components/product/product-grid'
import { FilterPanel } from '@/components/products/filter-panel'
import { SortSelect } from '@/components/products/sort-select'
import { buttonClasses } from '@/lib/button-styles'
import { formatNumber } from '@/lib/format'
import {
  DEFAULT_FILTERS,
  filterProducts,
  PAGE_SIZE,
  sortProducts,
  type ProductFilters,
} from '@/lib/product-query'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'

type ProductBrowserProps = {
  products: readonly Product[]
  initialFilters?: Partial<ProductFilters>
}

export function ProductBrowser({ products, initialFilters }: ProductBrowserProps) {
  const [filters, setFilters] = useState<ProductFilters>({ ...DEFAULT_FILTERS, ...initialFilters })
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false)
  const filterPanelId = useId()
  const searchInputId = useId()

  const results = useMemo(
    () => sortProducts(filterProducts(products, filters), filters.sort),
    [products, filters],
  )
  const visibleProducts = results.slice(0, visibleCount)

  const resultsLabel =
    results.length === products.length
      ? `عدد المنتجات: ${formatNumber(products.length)}`
      : `${formatNumber(results.length)} من أصل ${formatNumber(products.length)} منتج`

  function updateFilters(patch: Partial<ProductFilters>) {
    setFilters((current) => ({ ...current, ...patch }))
    setVisibleCount(PAGE_SIZE)
  }

  function clearFilters() {
    setFilters((current) => ({ ...DEFAULT_FILTERS, sort: current.sort }))
    setVisibleCount(PAGE_SIZE)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-10">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <button
          type="button"
          onClick={() => setIsFilterPanelOpen((open) => !open)}
          aria-expanded={isFilterPanelOpen}
          aria-controls={filterPanelId}
          className={cn(buttonClasses({ variant: 'outline', fullWidth: true }), 'lg:hidden')}
        >
          {isFilterPanelOpen ? 'إخفاء الفلاتر' : 'عرض الفلاتر'}
        </button>
        <div
          id={filterPanelId}
          className={cn(
            'mt-4 rounded-2xl border border-border bg-surface p-5 lg:mt-0 lg:block',
            isFilterPanelOpen ? 'block' : 'hidden',
          )}
        >
          <FilterPanel
            filters={filters}
            hasActiveFilters={
              filters.query.trim() !== '' ||
              filters.priceRange !== 'all' ||
              filters.colorIds.length > 0 ||
              filters.minRating > 0
            }
            onChange={updateFilters}
            onClear={clearFilters}
          />
        </div>
      </div>

      <div className="min-w-0 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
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
              placeholder="ابحث بالاسم أو الكود أو الوصف"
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
          <SortSelect value={filters.sort} onChange={(sort) => updateFilters({ sort })} />
        </div>

        <p role="status" className="text-sm text-muted-foreground">
          {resultsLabel}
        </p>

        {results.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="لا توجد منتجات مطابقة"
            description="جرّب تغيير كلمات البحث أو إزالة بعض الفلاتر."
          >
            <button type="button" onClick={clearFilters} className={buttonClasses({ variant: 'outline' })}>
              إعادة ضبط الفلاتر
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
    </div>
  )
}
