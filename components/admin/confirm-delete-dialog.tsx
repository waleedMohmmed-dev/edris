'use client'

import { Loader2 } from 'lucide-react'
import { useActionState, useEffect, useRef } from 'react'
import { createPortal, useFormStatus } from 'react-dom'
import { deleteProduct, type ActionState } from '@/app/admin/actions'
import type { AdminProduct } from '@/lib/admin/product-validation'

const IDLE_STATE: ActionState = { status: 'idle' }

type ConfirmDeleteDialogProps = {
  product: AdminProduct
  onClose: () => void
  onDeleted: () => void
}

export function ConfirmDeleteDialog({ product, onClose, onDeleted }: ConfirmDeleteDialogProps) {
  const handledStateRef = useRef<ActionState | null>(null)
  const [state, formAction] = useActionState(deleteProduct, IDLE_STATE)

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
    onDeleted()
    onClose()
  }, [state, onDeleted, onClose])

  const modal = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-product-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4"
    >
      <div className="max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-border bg-background text-foreground shadow-xl">
        <form action={formAction} className="space-y-6 p-6">
        <input type="hidden" name="id" value={product.id} />

        <div className="space-y-2">
          <h2 id="delete-product-title" className="text-xl font-bold">
            حذف المنتج؟
          </h2>
          <p className="text-sm text-muted-foreground">
            سيتم حذف “<span className="font-bold text-foreground">{product.title}</span>” نهائيًا من المتجر. لا يمكن
            التراجع عن هذا الإجراء.
          </p>
        </div>

        {state.status === 'error' && state.message && (
          <p role="alert" className="text-sm font-bold text-danger">
            {state.message}
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-bold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            إلغاء
          </button>
          <DeleteButton />
        </div>
      </form>
      </div>
    </div>
  )

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : modal
}

function DeleteButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-danger px-6 text-sm font-bold text-primary-foreground transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
      {pending ? 'جارٍ الحذف...' : 'حذف المنتج'}
    </button>
  )
}
