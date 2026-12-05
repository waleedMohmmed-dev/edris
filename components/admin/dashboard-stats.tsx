import { Package, Tag } from 'lucide-react'
import { formatNumber } from '@/lib/format'

type DashboardStatsProps = {
  totalProducts: number
  discountedProducts: number
}

export function DashboardStats({ totalProducts, discountedProducts }: DashboardStatsProps) {
  const stats = [
    { label: 'إجمالي المنتجات', value: totalProducts, Icon: Package },
    { label: 'منتجات عليها خصم', value: discountedProducts, Icon: Tag },
  ]

  return (
    <section aria-label="ملخص المتجر" className="grid gap-4 sm:grid-cols-2">
      {stats.map(({ label, value, Icon }) => (
        <article
          key={label}
          className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-background p-6"
        >
          <div className="space-y-1">
            <p className="text-sm font-bold text-muted-foreground">{label}</p>
            <p className="text-3xl font-bold tabular-nums text-foreground">{formatNumber(value)}</p>
          </div>
          <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Icon aria-hidden="true" className="size-6" />
          </span>
        </article>
      ))}
    </section>
  )
}
