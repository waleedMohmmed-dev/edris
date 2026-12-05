import type { Product } from './types'

export const PAGE_SIZE = 12

export type ProductFilters = {
  query: string
}

export const DEFAULT_FILTERS: ProductFilters = {
  query: '',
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
