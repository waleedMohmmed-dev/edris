'use client'

import { COLORS, type ColorId } from '@/lib/colors'
import { cn } from '@/lib/utils'

export function ColorDots({ colorIds }: { colorIds: readonly ColorId[] }) {
  return (
    <ul className="flex items-center gap-1.5" aria-label="الألوان المتاحة">
      {colorIds.map((colorId) => (
        <li
          key={colorId}
          title={COLORS[colorId].name}
          className="size-4 rounded-full border border-black/10"
          style={{ backgroundColor: COLORS[colorId].hex }}
        >
          <span className="sr-only">{COLORS[colorId].name}</span>
        </li>
      ))}
    </ul>
  )
}

export function ColorPicker({
  colorIds,
  selectedId,
  onSelect,
}: {
  colorIds: readonly ColorId[]
  selectedId: ColorId
  onSelect: (colorId: ColorId) => void
}) {
  return (
    <div role="group" aria-label="اختر اللون" className="flex flex-wrap gap-3">
      {colorIds.map((colorId) => {
        const isSelected = colorId === selectedId
        return (
          <button
            key={colorId}
            type="button"
            onClick={() => onSelect(colorId)}
            aria-pressed={isSelected}
            aria-label={COLORS[colorId].name}
            title={COLORS[colorId].name}
            className={cn(
              'flex size-11 items-center justify-center rounded-full border-2 p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              isSelected ? 'border-primary' : 'border-border hover:border-primary/50',
            )}
          >
            <span
              className="block size-full rounded-full border border-black/10"
              style={{ backgroundColor: COLORS[colorId].hex }}
            />
          </button>
        )
      })}
    </div>
  )
}
