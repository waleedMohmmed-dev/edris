'use client'

import { Search, X } from 'lucide-react'
import { useRef } from 'react'
import { ProductImage } from '@/components/product/product-image'
import type { ColorId } from '@/lib/colors'
import type { ProductMedia } from '@/lib/types'
import { cn } from '@/lib/utils'

export function ProductGallery({
  images,
  activeColorId,
  onSelectColor,
  productName,
}: {
  images: readonly ProductMedia[]
  activeColorId: ColorId
  onSelectColor: (colorId: ColorId) => void
  productName: string
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const activeImage = images.find((image) => image.colorId === activeColorId) ?? images[0]

  return (
    <div className="space-y-4">
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-border bg-muted">
        <div key={activeImage.src} className="absolute inset-0 animate-in fade-in duration-500">
          <ProductImage
            src={activeImage.src}
            alt={activeImage.alt}
            sizes="(min-width: 1024px) 40vw, 100vw"
            priority
          />
        </div>
        {activeImage.src && (
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            className="absolute bottom-3 end-3 flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 text-xs font-bold text-foreground shadow-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Search aria-hidden="true" className="size-3.5" />
            تكبير الصورة
          </button>
        )}
      </div>

      {images.length > 1 && (
        <ul className="grid grid-cols-4 gap-3" aria-label="صور المنتج حسب اللون">
          {images.map((image) => {
            const isActive = image.colorId === activeColorId
            return (
              <li key={image.src}>
                <button
                  type="button"
                  onClick={() => onSelectColor(image.colorId)}
                  aria-pressed={isActive}
                  aria-label={`عرض ${image.alt}`}
                  className={cn(
                    'relative block aspect-square w-full overflow-hidden rounded-2xl border-2 bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    isActive ? 'border-primary' : 'border-transparent hover:border-border',
                  )}
                >
                  <ProductImage src={image.src} alt={image.alt} sizes="120px" />
                </button>
              </li>
            )
          })}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        aria-label={`صورة ${productName} بالحجم الكامل`}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="m-auto w-[min(92vw,52rem)] overflow-hidden rounded-3xl bg-background p-0 backdrop:bg-foreground/70"
      >
        <div className="relative aspect-square">
          <ProductImage src={activeImage.src} alt={activeImage.alt} sizes="92vw" />
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="إغلاق الصورة المكبرة"
          className="absolute end-3 top-3 flex size-10 items-center justify-center rounded-full bg-background text-foreground shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </dialog>
    </div>
  )
}
