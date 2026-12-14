import { MAX_LINE_QUANTITY } from './cart'
import { POPULAR_COLOR_IDS, type ColorId } from './colors'
import { calculateFinalPrice } from './pricing'
import type { Product } from './types'

export type ProductRow = {
  id: number | string
  title: string | null
  price: number | string | null
  discount: number | string | null
  image_url: string | null
}

export const PRODUCT_TABLE = 'data'
export const PRODUCT_COLUMNS = 'id, title, price, discount, image_url'
export const PRODUCT_IMAGE_BUCKET = 'products'
export const PUBLIC_IMAGE_PATH_MARKER = `/storage/v1/object/public/${PRODUCT_IMAGE_BUCKET}/`

const DEFAULT_COLOR: ColorId = POPULAR_COLOR_IDS[0]

export function extractProductStoragePath(imageUrl: string | null): string | null {
  const raw = imageUrl?.trim() ?? ''
  if (!raw) return null

  const markerIndex = raw.indexOf(PUBLIC_IMAGE_PATH_MARKER)
  if (markerIndex !== -1) {
    const path = decodeURIComponent(raw.slice(markerIndex + PUBLIC_IMAGE_PATH_MARKER.length)).replace(/^\/+/, '')
    return path || null
  }

  if (!/^(https?:\/\/|\/)/.test(raw)) {
    return raw.replace(/^products\//, '').replace(/^\/+/, '') || null
  }

  return null
}

export function toImageSrc(imageUrl: string | null): string {
  const storagePath = extractProductStoragePath(imageUrl)
  if (storagePath) {
    const encoded = storagePath
      .split('/')
      .filter(Boolean)
      .map((segment) => encodeURIComponent(segment))
      .join('/')
    return encoded ? `/media/products/${encoded}` : ''
  }

  const raw = imageUrl?.trim() ?? ''
  return /^(https?:\/\/|\/)/.test(raw) ? raw : ''
}

export function mapProductRow(row: ProductRow): Product | null {
  const name = row.title?.trim()
  const price = row.price === null ? Number.NaN : Number(row.price)

  if (!name || !Number.isFinite(price) || price < 0) {
    console.error(`[catalog] Skipped product row ${row.id}: missing title or invalid price`)
    return null
  }

  const id = String(row.id)
  const finalPrice = calculateFinalPrice(price, row.discount)
  const originalPrice = Math.round(price)
  const rawDiscount = Math.min(Math.max(Number(row.discount ?? 0), 0), 100)
  const discountPercent = Number.isFinite(rawDiscount) ? Math.round(rawDiscount) : 0
  const hasDiscount = originalPrice > finalPrice

  return {
    id,
    slug: id,
    name,
    code: `EDR-${id}`,
    description: '',
    price: finalPrice,
    ...(hasDiscount ? { originalPrice, discountPercent } : {}),
    images: [{ src: toImageSrc(row.image_url), alt: name, colorId: DEFAULT_COLOR }],
    availableColors: [...POPULAR_COLOR_IDS],
    rating: 0,
    popularity: 0,
    isBestSeller: false,
    isNew: false,
    availableStock: MAX_LINE_QUANTITY,
  }
}

export function formatCatalogVersion(productCount: number | string | null, maxUpdatedAt: string | null): string {
  const count = Number(productCount ?? 0)
  return `${Number.isFinite(count) ? count : 0}:${maxUpdatedAt ?? 'empty'}`
}
