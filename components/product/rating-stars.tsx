import { Star } from 'lucide-react'

export function RatingStars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
      <Star aria-hidden="true" className="size-4 fill-primary text-primary" />
      <span className="font-bold text-foreground">{rating.toFixed(1)}</span>
      <span className="sr-only">من 5 نجوم</span>
    </span>
  )
}
