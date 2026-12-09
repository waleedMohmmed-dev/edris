import { toImageSrc } from '@/lib/catalog-shared'
import { createClient } from '@/lib/supabase/server'
import type { AdminProduct } from './product-validation'

type ProductRow = {
  id: number | string
  title: string | null
  price: number | string | null
  discount: number | string | null
  image_url: string | null
}

function toAdminProduct(row: ProductRow): AdminProduct {
  return {
    id: Number(row.id),
    title: row.title ?? '',
    price: Number(row.price ?? 0),
    discount: Number(row.discount ?? 0),
    image_url: row.image_url ? toImageSrc(row.image_url) || row.image_url : null,
  }
}

export async function fetchAdminProducts(): Promise<{ products: AdminProduct[]; loadFailed: boolean }> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('data')
    .select('id, title, price, discount, image_url')
    .order('id', { ascending: true })

  if (error) {
    console.error('[admin] Product list read failed:', error.message)
    return { products: [], loadFailed: true }
  }

  return { products: ((data ?? []) as ProductRow[]).map(toAdminProduct), loadFailed: false }
}
