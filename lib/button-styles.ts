import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
type ButtonSize = 'md' | 'lg'

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
}: { variant?: ButtonVariant; size?: ButtonSize; fullWidth?: boolean } = {}) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
    size === 'md' && 'h-11 px-4 text-sm',
    size === 'lg' && 'h-13 px-8 text-base',
    variant === 'primary' && 'bg-primary text-primary-foreground hover:bg-primary-hover',
    variant === 'secondary' && 'bg-accent text-secondary hover:bg-accent/80',
    variant === 'outline' && 'border-2 border-primary text-primary hover:bg-primary/5',
    variant === 'ghost' && 'text-primary hover:bg-primary/10',
    fullWidth && 'w-full',
  )
}
