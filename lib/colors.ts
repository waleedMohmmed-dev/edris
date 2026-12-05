export const COLORS = {
  ivory: { name: 'عاجي', hex: '#F4EEE2' },
  white: { name: 'أبيض', hex: '#FFFFFF' },
  beige: { name: 'بيج', hex: '#D8C3A3' },
  grey: { name: 'رمادي فاتح', hex: '#C9CDD1' },
  charcoal: { name: 'رمادي فحمي', hex: '#4A4F57' },
  turquoise: { name: 'تركوازي', hex: '#2BB7C4' },
  teal: { name: 'بترولي', hex: '#0F6470' },
  navy: { name: 'كحلي', hex: '#1E2F4D' },
} as const

export type ColorId = keyof typeof COLORS

export const COLOR_IDS = Object.keys(COLORS) as ColorId[]

export const POPULAR_COLOR_IDS = ['ivory', 'white', 'beige', 'grey', 'navy'] as const satisfies readonly ColorId[]

export function isColorId(value: string): value is ColorId {
  return Object.prototype.hasOwnProperty.call(COLORS, value)
}
