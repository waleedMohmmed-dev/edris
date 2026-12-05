import { useId } from 'react'
import { SORT_OPTIONS, type SortKey } from '@/lib/product-query'

export function SortSelect({ value, onChange }: { value: SortKey; onChange: (value: SortKey) => void }) {
  const selectId = useId()

  return (
    <div className="flex items-center gap-3">
      <label htmlFor={selectId} className="shrink-0 text-sm font-bold">
        ترتيب حسب
      </label>
      <select
        id={selectId}
        value={value}
        onChange={(event) => {
          const option = SORT_OPTIONS.find((item) => item.value === event.target.value)
          if (option) onChange(option.value)
        }}
        className="h-12 w-full rounded-full border border-border bg-background px-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-56"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
