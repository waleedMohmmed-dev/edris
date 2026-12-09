'use client'

import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import {
  formatCatalogVersion,
  mapProductRow,
  PRODUCT_COLUMNS,
  PRODUCT_TABLE,
  type ProductRow,
} from './catalog-shared'
import type { Product } from './types'

export const CATALOG_CACHE_KEY = 'catalog:v1'
export const CATALOG_CACHE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000

export type CatalogCacheEntry = {
  version: string
  savedAt: number
  products: Product[]
}

type CatalogVersionRow = {
  product_count: number | string | null
  max_updated_at: string | null
}

let browserSupabaseClient: SupabaseClient | undefined

function getBrowserSupabaseClient(): SupabaseClient {
  if (!browserSupabaseClient) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (!url || !anonKey) {
      throw new Error('Supabase public environment variables are not set')
    }
    browserSupabaseClient = createClient(url, anonKey, { auth: { persistSession: false } })
  }
  return browserSupabaseClient
}

export async function getCatalogVersion(): Promise<string> {
  const { data, error } = await getBrowserSupabaseClient().rpc('get_catalog_version')
  if (error) throw new Error(`Catalog version check failed: ${error.message}`)

  const row = (Array.isArray(data) ? data[0] : data) as CatalogVersionRow | undefined
  return formatCatalogVersion(row?.product_count ?? 0, row?.max_updated_at ?? null)
}

export async function fetchClientCatalog(): Promise<Product[]> {
  const { data, error } = await getBrowserSupabaseClient()
    .from(PRODUCT_TABLE)
    .select(PRODUCT_COLUMNS)
    .order('id', { ascending: true })

  if (error) throw new Error(`Catalog fetch failed: ${error.message}`)

  return ((data ?? []) as ProductRow[]).flatMap((row) => {
    const product = mapProductRow(row)
    return product ? [product] : []
  })
}

export function readCatalogCache(): CatalogCacheEntry | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(CATALOG_CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<CatalogCacheEntry>
    if (
      typeof parsed.version !== 'string' ||
      typeof parsed.savedAt !== 'number' ||
      !Array.isArray(parsed.products)
    ) {
      return null
    }
    return { version: parsed.version, savedAt: parsed.savedAt, products: parsed.products }
  } catch {
    return null
  }
}

export function writeCatalogCache(entry: CatalogCacheEntry): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(CATALOG_CACHE_KEY, JSON.stringify(entry))
  } catch {
    // Ignore storage quota / private mode failures.
  }
}

export function isCatalogCacheExpired(entry: CatalogCacheEntry, now = Date.now()): boolean {
  return now - entry.savedAt > CATALOG_CACHE_MAX_AGE_MS
}
