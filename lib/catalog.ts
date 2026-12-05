import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { cache } from 'react'
import { MAX_LINE_QUANTITY } from './cart'
import { POPULAR_COLOR_IDS, type ColorId } from './colors'
import { calculateFinalPrice } from './pricing'
import type { Product } from './types'

type ProductRow = {
  id: number | string
  title: string | null
  price: number | string | null
  discount: number | string | null
  image_url: string | null
}

const PRODUCT_TABLE = 'data'
const PRODUCT_COLUMNS = 'id, title, price, discount, image_url'

// The table has no colour column, so every row uses these static storefront defaults.
const DEFAULT_COLOR: ColorId = POPULAR_COLOR_IDS[0]

let supabaseClient: SupabaseClient | undefined

function getSupabaseClient(): SupabaseClient {
  if (!supabaseClient) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (!url || !anonKey) {
      throw new Error('Supabase environment variables are not set')
    }
    supabaseClient = createClient(url, anonKey, { auth: { persistSession: false } })
  }
  return supabaseClient
}

function toImageSrc(imageUrl: string | null): string {
  const src = imageUrl?.trim() ?? ''
  return /^(https?:\/\/|\/)/.test(src) ? src : ''
}

function toProduct(row: ProductRow): Product | null {
  const name = row.title?.trim()
  const price = row.price === null ? Number.NaN : Number(row.price)

  if (!name || !Number.isFinite(price) || price < 0) {
    console.error(`[catalog] Skipped product row ${row.id}: missing title or invalid price`)
    return null
  }

  const id = String(row.id)
  return {
    id,
    slug: id,
    name,
    code: `EDR-${id}`,
    description: '',
    price: calculateFinalPrice(price, row.discount),
    images: [{ src: toImageSrc(row.image_url), alt: name, colorId: DEFAULT_COLOR }],
    availableColors: [...POPULAR_COLOR_IDS],
    rating: 0,
    popularity: 0,
    isBestSeller: false,
    isNew: false,
    availableStock: MAX_LINE_QUANTITY,
  }
}

async function fetchProductRows(): Promise<ProductRow[]> {
  const { data, error } = await getSupabaseClient()
    .from(PRODUCT_TABLE)
    .select(PRODUCT_COLUMNS)
    .order('id', { ascending: true })

  if (error) throw new Error(`Supabase product read failed: ${describeError(error)}`)
  return (data ?? []) as ProductRow[]
}

function describeError(error: unknown): string {
  if (error && typeof error === 'object' && 'message' in error) {
    const { message, code } = error as { message: unknown; code?: unknown }
    return [typeof code === 'string' ? `code=${code}` : null, String(message)].filter(Boolean).join(' ')
  }
  return error instanceof Error ? error.message : 'unknown error'
}

// Single data-access boundary for product reads. Supabase is the only product source:
// an empty table returns an empty catalog, and a failed read throws for the error boundary.
export const getProducts = cache(async (): Promise<Product[]> => {
  const rows = await fetchProductRows()
  return rows.flatMap((row) => {
    const product = toProduct(row)
    return product ? [product] : []
  })
})

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await getProducts()
  return products.find((product) => product.slug === slug)
}
