import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export function EmptyState({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: LucideIcon
  title: string
  description?: string
  children?: ReactNode
}) {
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-border bg-surface px-6 py-14 text-center"
    >
      <span className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon aria-hidden="true" className="size-7" />
      </span>
      <div className="space-y-2">
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
        {description && <p className="max-w-md leading-relaxed text-muted-foreground">{description}</p>}
      </div>
      {children}
    </div>
  )
}
