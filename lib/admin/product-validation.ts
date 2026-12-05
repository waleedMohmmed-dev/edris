export const PRODUCT_TITLE_MAX_LENGTH = 120
export const PRODUCT_PRICE_MAX = 1_000_000
export const PRODUCT_IMAGE_MAX_BYTES = 5 * 1024 * 1024

export const PRODUCT_IMAGE_TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
}

export const PRODUCT_IMAGE_ACCEPT = Object.keys(PRODUCT_IMAGE_TYPES).join(',')

export type AdminProduct = {
  id: number
  title: string
  price: number
  discount: number
  image_url: string | null
}

export type ProductFormValues = {
  title: string
  price: number
  discount: number
}

export type ProductFieldErrors = Partial<Record<'title' | 'price' | 'discount' | 'image', string>>

export function parseProductForm(formData: FormData): { values: ProductFormValues; errors: ProductFieldErrors } {
  const errors: ProductFieldErrors = {}

  const title = String(formData.get('title') ?? '').trim()
  if (title.length < 2 || title.length > PRODUCT_TITLE_MAX_LENGTH) {
    errors.title = `أدخل اسم المنتج بين حرفين و${PRODUCT_TITLE_MAX_LENGTH} حرف.`
  }

  const rawPrice = String(formData.get('price') ?? '').trim()
  const price = rawPrice === '' ? Number.NaN : Number(rawPrice)
  if (!Number.isFinite(price) || price <= 0 || price > PRODUCT_PRICE_MAX) {
    errors.price = 'أدخل سعرًا صحيحًا أكبر من صفر.'
  }

  const rawDiscount = String(formData.get('discount') ?? '').trim()
  const discount = rawDiscount === '' ? 0 : Number(rawDiscount)
  if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
    errors.discount = 'أدخل نسبة خصم صحيحة من 0 إلى 100.'
  }

  return { values: { title, price, discount }, errors }
}

export function readImageFile(formData: FormData): File | null {
  const value = formData.get('image')
  return value instanceof File && value.size > 0 ? value : null
}

export function getValidationErrorForImage(file: File | null): string | null {
  if (!file) return null
  if (!Object.hasOwn(PRODUCT_IMAGE_TYPES, file.type)) return 'الصيغ المسموحة: JPEG وPNG وWebP وAVIF.'
  if (file.size > PRODUCT_IMAGE_MAX_BYTES) return 'يجب ألا يتجاوز حجم الصورة 5 ميجابايت.'
  return null
}
