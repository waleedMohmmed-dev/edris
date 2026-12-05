import type { ColorId } from './colors'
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

export const PRICE_RANGES = [
  { id: 'all', label: 'كل الأسعار', min: 0, max: Infinity },
  { id: 'under-500', label: 'أقل من 500 جنيه', min: 0, max: 499 },
  { id: '500-999', label: 'من 500 إلى 999 جنيه', min: 500, max: 999 },
  { id: '1000-1999', label: 'من 1000 إلى 1999 جنيه', min: 1000, max: 1999 },
  { id: '2000-plus', label: '2000 جنيه فأكثر', min: 2000, max: Infinity },
] as const

export type PriceRangeId = (typeof PRICE_RANGES)[number]['id']

export const RATING_OPTIONS = [
  { value: 0, label: 'كل التقييمات' },
  { value: 4, label: '4 نجوم فأكثر' },
  { value: 4.5, label: '4.5 نجوم فأكثر' },
] as const

export type ProductFilters = {
  query: string
  priceRange: PriceRangeId
  colorIds: ColorId[]
  minRating: number
  sort: SortKey
}

export const DEFAULT_FILTERS: ProductFilters = {
  query: '',
  priceRange: 'all',
  colorIds: [],
  minRating: 0,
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
  const priceRange = PRICE_RANGES.find((range) => range.id === filters.priceRange) ?? PRICE_RANGES[0]

  return products.filter(
    (product) =>
      matchesQuery(product, filters.query) &&
      product.price >= priceRange.min &&
      product.price <= priceRange.max &&
      (filters.colorIds.length === 0 ||
        product.availableColors.some((colorId) => filters.colorIds.includes(colorId))) &&
      product.rating >= filters.minRating,
  )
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
