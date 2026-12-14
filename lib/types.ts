import type { ColorId } from './colors'

export type ProductMedia = {
  src: string
  alt: string
  colorId: ColorId
}

export type Product = {
  id: string
  slug: string
  name: string
  code: string
  description: string
  price: number
  originalPrice?: number
  discountPercent?: number
  images: ProductMedia[]
  availableColors: ColorId[]
  rating: number
  popularity: number
  isBestSeller: boolean
  isNew: boolean
  availableStock: number
}
