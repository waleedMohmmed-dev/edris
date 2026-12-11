'use client'

import { Loader2, X } from 'lucide-react'
import { useActionState, useEffect, useRef, useState, type ChangeEvent } from 'react'
import { createPortal, useFormStatus } from 'react-dom'
import { createProduct, updateProduct, type ActionState } from '@/app/admin/actions'
import {
  getValidationErrorForImage,
  PRODUCT_IMAGE_ACCEPT,
  PRODUCT_TITLE_MAX_LENGTH,
  type AdminProduct,
} from '@/lib/admin/product-validation'
import { formatEgp } from '@/lib/format'
import { calculateFinalPrice } from '@/lib/pricing'

const IDLE_STATE: ActionState = { status: 'idle' }

const inputClass =
  'h-11 w-full rounded-xl border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

const fieldErrorClass = 'text-sm font-bold text-danger'

type ProductFormDialogProps = {
  product: AdminProduct | null
  onClose: () => void
  onSaved: () => void
}

export function ProductFormDialog({ product, onClose, onSaved }: ProductFormDialogProps) {
  const handledStateRef = useRef<ActionState | null>(null)
  const isEditing = product !== null
  const [state, formAction] = useActionState(isEditing ? updateProduct : createProduct, IDLE_STATE)

  const [price, setPrice] = useState(product?.price ?? Number.NaN)
  const [discount, setDiscount] = useState(product?.discount ?? 0)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [localImageError, setLocalImageError] = useState<string | null>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  useEffect(() => {
    if (state.status !== 'success' || handledStateRef.current === state) return
    handledStateRef.current = state
    onSaved()
    onClose()
  }, [state, onSaved, onClose])

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0] ?? null
    const imageError = file ? getValidationErrorForImage(file) : null
    setLocalImageError(imageError)
    setPreviewUrl(file && !imageError ? URL.createObjectURL(file) : null)
  }

  const fieldErrors = state.fieldErrors ?? {}
  const imageMessage = localImageError ?? fieldErrors.image ?? null
  const displayedImage = previewUrl ?? product?.image_url ?? null
  const finalPrice = Number.isFinite(price) ? calculateFinalPrice(price, discount) : null

  const modal = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-form-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4"
    >
      <div className="max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-background text-foreground shadow-xl">
        <form action={formAction} className="w-full min-w-0 space-y-6 p-4 sm:p-6">
        {isEditing && <input type="hidden" name="id" value={product.id} />}

        <div className="flex items-center justify-between gap-4">
          <h2 id="product-form-title" className="text-xl font-bold">
            {isEditing ? 'تعديل المنتج' : 'إضافة منتج جديد'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        {state.status === 'error' && state.message && (
          <p role="alert" className={fieldErrorClass}>
            {state.message}
          </p>
        )}

        <div className="space-y-2">
          <label htmlFor="product-title" className="block text-sm font-bold">
            اسم المنتج
          </label>
          <input
            id="product-title"
            name="title"
            type="text"
            required
            minLength={2}
            maxLength={PRODUCT_TITLE_MAX_LENGTH}
            defaultValue={product?.title ?? ''}
            aria-invalid={Boolean(fieldErrors.title)}
            aria-describedby={fieldErrors.title ? 'product-title-error' : undefined}
            className={inputClass}
          />
          {fieldErrors.title && (
            <p id="product-title-error" className={fieldErrorClass}>
              {fieldErrors.title}
            </p>
          )}
        </div>

        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          <div className="min-w-0 space-y-2">
            <label htmlFor="product-price" className="block text-sm font-bold">
              السعر بالجنيه
            </label>
            <input
              id="product-price"
              name="price"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              required
              dir="ltr"
              defaultValue={product?.price ?? ''}
              onChange={(event) => setPrice(event.currentTarget.valueAsNumber)}
              aria-invalid={Boolean(fieldErrors.price)}
              aria-describedby={fieldErrors.price ? 'product-price-error' : undefined}
              className={inputClass}
            />
            {fieldErrors.price && (
              <p id="product-price-error" className={fieldErrorClass}>
                {fieldErrors.price}
              </p>
            )}
          </div>

          <div className="min-w-0 space-y-2">
            <label htmlFor="product-discount" className="block text-sm font-bold">
              نسبة الخصم %
            </label>
            <input
              id="product-discount"
              name="discount"
              type="number"
              inputMode="decimal"
              min={0}
              max={100}
              step="any"
              dir="ltr"
              defaultValue={product?.discount ?? 0}
              onChange={(event) => setDiscount(event.currentTarget.valueAsNumber || 0)}
              aria-invalid={Boolean(fieldErrors.discount)}
              aria-describedby={fieldErrors.discount ? 'product-discount-error' : undefined}
              className={inputClass}
            />
            {fieldErrors.discount && (
              <p id="product-discount-error" className={fieldErrorClass}>
                {fieldErrors.discount}
              </p>
            )}
          </div>
        </div>

        <p aria-live="polite" className="rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground">
          السعر بعد الخصم:{' '}
          <span className="font-bold text-primary tabular-nums">
            {finalPrice === null ? 'أدخل سعرًا صحيحًا' : formatEgp(finalPrice)}
          </span>
        </p>

        <div className="space-y-2">
          <label htmlFor="product-image" className="block text-sm font-bold">
            صورة المنتج
          </label>
          <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-muted">
              {displayedImage ? (
                <img src={displayedImage} alt="معاينة صورة المنتج" className="size-full object-cover" />
              ) : (
                <span className="px-2 text-center text-xs text-muted-foreground">لم تُختر صورة بعد</span>
              )}
            </div>
            <input
              id="product-image"
              name="image"
              type="file"
              accept={PRODUCT_IMAGE_ACCEPT}
              onChange={handleImageChange}
              aria-invalid={Boolean(imageMessage)}
              aria-describedby="product-image-hint"
              className="block w-full min-w-0 text-sm text-muted-foreground file:me-4 file:rounded-full file:border-0 file:bg-primary/10 file:px-4 file:py-2 file:text-sm file:font-bold file:text-primary"
            />
          </div>
          <p id="product-image-hint" className="text-xs text-muted-foreground">
            الصيغ المسموحة: JPEG وPNG وWebP وAVIF، بحد أقصى 5 ميجابايت.
            {isEditing && ' اختر صورة جديدة لاستبدال الصورة الحالية.'}
          </p>
          {imageMessage && <p className={fieldErrorClass}>{imageMessage}</p>}
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-bold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            إلغاء
          </button>
          <SubmitButton label={isEditing ? 'حفظ التعديلات' : 'إضافة المنتج'} pendingLabel="جارٍ الحفظ..." />
        </div>
      </form>
      </div>
    </div>
  )

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : modal
}

function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
      {pending ? pendingLabel : label}
    </button>
  )
}
