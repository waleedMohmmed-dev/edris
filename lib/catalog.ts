import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { cache } from 'react'
import {
  formatCatalogVersion,
  mapProductRow,
  PRODUCT_COLUMNS,
  PRODUCT_TABLE,
  type ProductRow,
} from './catalog-shared'
import type { Product } from './types'

type CatalogVersionRow = {
  product_count: number | string | null
  max_updated_at: string | null
}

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
    const product = mapProductRow(row)
    return product ? [product] : []
  })
})

export const getCatalogVersionServer = cache(async (): Promise<string> => {
  const { data, error } = await getSupabaseClient().rpc('get_catalog_version')
  if (error) {
    console.error(`[catalog] Version check failed: ${describeError(error)}`)
    return ''
  }

  const row = (Array.isArray(data) ? data[0] : data) as CatalogVersionRow | undefined
  return formatCatalogVersion(row?.product_count ?? 0, row?.max_updated_at ?? null)
})

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await getProducts()
  return products.find((product) => product.slug === slug)
}
