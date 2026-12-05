import type { ReactNode } from 'react'
import { buttonClasses } from '@/lib/button-styles'
import { COLOR_IDS, COLORS, type ColorId } from '@/lib/colors'
import {
  PRICE_RANGES,
  RATING_OPTIONS,
  type PriceRangeId,
  type ProductFilters,
} from '@/lib/product-query'

type FilterPanelProps = {
  filters: ProductFilters
  hasActiveFilters: boolean
  onChange: (patch: Partial<ProductFilters>) => void
  onClear: () => void
}

export function FilterPanel({ filters, hasActiveFilters, onChange, onClear }: FilterPanelProps) {
  function toggleColor(colorId: ColorId) {
    const colorIds = filters.colorIds.includes(colorId)
      ? filters.colorIds.filter((id) => id !== colorId)
      : [...filters.colorIds, colorId]
    onChange({ colorIds })
  }

  function selectPriceRange(priceRange: PriceRangeId) {
    onChange({ priceRange })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold">الفلاتر</h2>
        <button
          type="button"
          onClick={onClear}
          disabled={!hasActiveFilters}
          className={buttonClasses({ variant: 'ghost', size: 'md' })}
        >
          مسح الكل
        </button>
      </div>

      <FilterGroup legend="السعر">
        {PRICE_RANGES.map((range) => (
          <RadioOption
            key={range.id}
            name="price"
            label={range.label}
            checked={filters.priceRange === range.id}
            onSelect={() => selectPriceRange(range.id)}
          />
        ))}
      </FilterGroup>

      <FilterGroup legend="اللون">
        <ul className="grid grid-cols-2 gap-3">
          {COLOR_IDS.map((colorId) => (
            <li key={colorId}>
              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={filters.colorIds.includes(colorId)}
                  onChange={() => toggleColor(colorId)}
                  className="size-4 accent-primary"
                />
                <span
                  aria-hidden="true"
                  className="size-4 rounded-full border border-black/10"
                  style={{ backgroundColor: COLORS[colorId].hex }}
                />
                <span>{COLORS[colorId].name}</span>
              </label>
            </li>
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup legend="التقييم">
        {RATING_OPTIONS.map((option) => (
          <RadioOption
            key={option.value}
            name="rating"
            label={option.label}
            checked={filters.minRating === option.value}
            onSelect={() => onChange({ minRating: option.value })}
          />
        ))}
      </FilterGroup>
    </div>
  )
}

function FilterGroup({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset className="space-y-3">
      <legend className="mb-3 text-sm font-extrabold">{legend}</legend>
      {children}
    </fieldset>
  )
}

function RadioOption({
  name,
  label,
  checked,
  onSelect,
}: {
  name: string
  label: string
  checked: boolean
  onSelect: () => void
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm">
      <input type="radio" name={name} checked={checked} onChange={onSelect} className="size-4 accent-primary" />
      <span>{label}</span>
    </label>
  )
}
