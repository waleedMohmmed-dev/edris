'use client'

import { Minus, Plus } from 'lucide-react'

const stepButtonClass =
  'flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function QuantityStepper({
  value,
  min = 1,
  max,
  onChange,
  label,
}: {
  value: number
  min?: number
  max: number
  onChange: (value: number) => void
  label: string
}) {
  return (
    <div className="inline-flex items-center rounded-full border border-border bg-background p-1">
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`تقليل كمية ${label}`}
        className={stepButtonClass}
      >
        <Minus aria-hidden="true" className="size-4" />
      </button>
      <output aria-live="polite" className="min-w-12 text-center font-bold tabular-nums">
        {value}
      </output>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={`زيادة كمية ${label}`}
        className={stepButtonClass}
      >
        <Plus aria-hidden="true" className="size-4" />
      </button>
    </div>
  )
}
