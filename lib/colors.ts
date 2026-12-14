export const COLORS = {
  genzary: { name: 'جنزاري', hex: '#0E6B74' },
  cafe: { name: 'كافيه', hex: '#A67F5D' },
  marble: { name: 'ماربل', hex: '#E6E3DD' },
  grey: { name: 'رصاصي', hex: '#8E9399' },
  cashmere: { name: 'كشمير', hex: '#C98A95' },
  white: { name: 'أبيض', hex: '#FFFFFF' },
} as const

export type ColorId = keyof typeof COLORS

export const COLOR_IDS = Object.keys(COLORS) as ColorId[]

export const POPULAR_COLOR_IDS = [
  'genzary',
  'cafe',
  'marble',
  'grey',
  'cashmere',
  'white',
] as const satisfies readonly ColorId[]

export function isColorId(value: string): value is ColorId {
  return Object.prototype.hasOwnProperty.call(COLORS, value)
}
