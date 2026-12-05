const MAX_DISCOUNT_PERCENT = 100

export function calculateFinalPrice(price: number, discount: number | string | null | undefined): number {
  const percent = Math.min(Math.max(Number(discount ?? 0), 0), MAX_DISCOUNT_PERCENT)
  if (!Number.isFinite(percent)) return Math.round(price)
  return Math.round(price * (1 - percent / 100))
}
