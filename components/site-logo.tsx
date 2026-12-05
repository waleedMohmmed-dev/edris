import Image from 'next/image'
import { cn } from '@/lib/utils'

export function SiteLogo({ priority = false, className }: { priority?: boolean; className?: string }) {
  return (
    <span className={cn('inline-flex rounded-xl bg-logo-ink p-1.5', className)}>
      <Image
        src="/images/logo.webp"
        alt="شعار إدريس للمفروشات"
        width={1280}
        height={1133}
        priority={priority}
        className="h-11 w-auto sm:h-12"
      />
    </span>
  )
}
