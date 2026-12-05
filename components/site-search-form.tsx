import { Search } from 'lucide-react'
import { useId } from 'react'
import { cn } from '@/lib/utils'

export function SiteSearchForm({ className }: { className?: string }) {
  const inputId = useId()

  return (
    <form role="search" action="/products" method="get" className={cn('relative w-full', className)}>
      <label htmlFor={inputId} className="sr-only">
        ابحث عن منتج
      </label>
      <input
        id={inputId}
        type="search"
        name="q"
        placeholder="ابحث عن منتج أو كود"
        className="h-11 w-full rounded-full border border-border bg-surface ps-12 pe-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-search-cancel-button]:hidden"
      />
      <button
        type="submit"
        aria-label="بحث"
        className="absolute end-auto start-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Search aria-hidden="true" className="size-4" />
      </button>
    </form>
  )
}
