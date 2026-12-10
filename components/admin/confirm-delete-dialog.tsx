'use client'

import { Loader2 } from 'lucide-react'
import { useActionState, useEffect, useRef } from 'react'
import { useFormStatus } from 'react-dom'
import { deleteProduct, type ActionState } from '@/app/admin/actions'
import type { AdminProduct } from '@/lib/admin/product-validation'

const IDLE_STATE: ActionState = { status: 'idle' }

type ConfirmDeleteDialogProps = {
  product: AdminProduct
  onClose: () => void
  onDeleted: () => void
}

export function ConfirmDeleteDialog({ product, onClose, onDeleted }: ConfirmDeleteDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const handledStateRef = useRef<ActionState | null>(null)
  const [state, formAction] = useActionState(deleteProduct, IDLE_STATE)

  useEffect(() => {
    dialogRef.current?.showModal()
  }, [])

  useEffect(() => {
    if (state.status !== 'success' || handledStateRef.current === state) return
    handledStateRef.current = state
    onDeleted()
    dialogRef.current?.close()
  }, [state, onDeleted])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="delete-product-title"
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl border border-border bg-background p-0 text-foreground shadow-xl backdrop:bg-foreground/40"
    >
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
            onClick={() => dialogRef.current?.close()}
            className="inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-bold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            إلغاء
          </button>
          <DeleteButton />
        </div>
      </form>
    </dialog>
  )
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
