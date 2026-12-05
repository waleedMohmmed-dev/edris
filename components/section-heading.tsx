import type { ReactNode } from 'react'

export function SectionHeading({
  id,
  title,
  description,
  children,
}: {
  id: string
  title: string
  description?: string
  children?: ReactNode
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl space-y-2">
        <h2 id={id} className="text-2xl font-extrabold text-balance text-foreground sm:text-3xl">
          {title}
        </h2>
        {description && <p className="leading-relaxed text-muted-foreground">{description}</p>}
      </div>
      {children}
    </div>
  )
}
