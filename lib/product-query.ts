import type { Product } from './types'

export const PAGE_SIZE = 12

export const SORT_OPTIONS = [
  { value: 'popular', label: 'الأكثر طلبًا' },
  { value: 'price-asc', label: 'السعر: من الأقل للأعلى' },
  { value: 'price-desc', label: 'السعر: من الأعلى للأقل' },
  { value: 'rating', label: 'الأعلى تقييمًا' },
  { value: 'newest', label: 'الأحدث' },
] as const

export type SortKey = (typeof SORT_OPTIONS)[number]['value']

export type ProductFilters = {
  query: string
  sort: SortKey
}

export const DEFAULT_FILTERS: ProductFilters = {
  query: '',
  sort: 'popular',
}

export function normalizeArabic(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

function matchesQuery(product: Product, query: string): boolean {
  const terms = normalizeArabic(query).split(' ').filter(Boolean)
  if (terms.length === 0) return true

  const searchableText = normalizeArabic([product.name, product.code, product.description].join(' '))
  return terms.every((term) => searchableText.includes(term))
}

export function filterProducts(products: readonly Product[], filters: ProductFilters): Product[] {
  return products.filter((product) => matchesQuery(product, filters.query))
}

export function sortProducts(products: readonly Product[], sort: SortKey): Product[] {
  const sorted = [...products]

  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating || b.popularity - a.popularity)
    case 'newest':
      return sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.popularity - a.popularity)
    case 'popular':
      return sorted.sort((a, b) => b.popularity - a.popularity)
  }
}
