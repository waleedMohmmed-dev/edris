'use client'

import { ImageOff } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

type ProductImageProps = {
  src: string
  alt: string
  sizes: string
  priority?: boolean
  className?: string
}

export function ProductImage({ src, alt, sizes, priority = false, className }: ProductImageProps) {
  const [hasError, setHasError] = useState(false)

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn('flex size-full items-center justify-center bg-muted text-muted-foreground', className)}
      >
        <ImageOff aria-hidden="true" className="size-10" />
      </div>
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setHasError(true)}
      className={cn('object-cover', className)}
    />
  )
}
