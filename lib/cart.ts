import { isColorId, type ColorId } from './colors'

export const CART_STORAGE_KEY = 'edris-cart-v1'
export const CART_SWR_KEY = 'edris-cart'
export const MAX_LINE_QUANTITY = 10

export type CartItem = {
  productId: string
  colorId: ColorId
  quantity: number
}

export function getCartLineKey(item: Pick<CartItem, 'productId' | 'colorId'>): string {
  return `${item.productId}:${item.colorId}`
}

export function getMaxLineQuantity(availableStock: number): number {
  return Math.max(0, Math.min(MAX_LINE_QUANTITY, availableStock))
}

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as Record<string, unknown>
  return (
    typeof candidate.productId === 'string' &&
    typeof candidate.colorId === 'string' &&
    isColorId(candidate.colorId) &&
    typeof candidate.quantity === 'number' &&
    Number.isInteger(candidate.quantity) &&
    candidate.quantity >= 1 &&
    candidate.quantity <= MAX_LINE_QUANTITY
  )
}

export function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return []
  try {
    const data: unknown = JSON.parse(raw)
    return Array.isArray(data) ? data.filter(isCartItem) : []
  } catch {
    return []
  }
}

type AddCartItemInput = CartItem & { maxQuantity: number }

export function addCartItem(items: readonly CartItem[], input: AddCartItemInput): CartItem[] {
  const lineKey = getCartLineKey(input)
  const exists = items.some((item) => getCartLineKey(item) === lineKey)

  if (!exists) {
    return [...items, { productId: input.productId, colorId: input.colorId, quantity: Math.min(input.quantity, input.maxQuantity) }]
  }

  return items.map((item) =>
    getCartLineKey(item) === lineKey
      ? { ...item, quantity: Math.min(item.quantity + input.quantity, input.maxQuantity) }
      : item,
  )
}

export function setCartItemQuantity(
  items: readonly CartItem[],
  lineKey: string,
  quantity: number,
  maxQuantity: number,
): CartItem[] {
  if (quantity < 1) return removeCartItem(items, lineKey)

  return items.map((item) =>
    getCartLineKey(item) === lineKey ? { ...item, quantity: Math.min(quantity, maxQuantity) } : item,
  )
}

export function removeCartItem(items: readonly CartItem[], lineKey: string): CartItem[] {
  return items.filter((item) => getCartLineKey(item) !== lineKey)
}
