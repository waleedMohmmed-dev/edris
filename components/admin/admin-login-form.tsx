'use client'

import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { useActionState, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { signInAdmin, type ActionState } from '@/app/admin/actions'

const IDLE_STATE: ActionState = { status: 'idle' }

const inputClass =
  'h-11 w-full rounded-xl border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function AdminLoginForm() {
  const [state, formAction] = useActionState(signInAdmin, IDLE_STATE)
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)

  return (
    <form action={formAction} className="space-y-5">
      {state.status === 'error' && state.message && (
        <p role="alert" className="rounded-xl border border-border bg-muted px-4 py-3 text-sm font-bold text-danger">
          {state.message}
        </p>
      )}

      <div className="space-y-2">
        <label htmlFor="admin-email" className="block text-sm font-bold text-foreground">
          البريد الإلكتروني
        </label>
        <input
          id="admin-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          dir="ltr"
          className={inputClass}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="admin-password" className="block text-sm font-bold text-foreground">
          كلمة المرور
        </label>
        <div className="relative">
          <input
            id="admin-password"
            name="password"
            type={isPasswordVisible ? 'text' : 'password'}
            autoComplete="current-password"
            required
            dir="ltr"
            className={`${inputClass} pe-12`}
          />
          <button
            type="button"
            onClick={() => setIsPasswordVisible((visible) => !visible)}
            aria-label={isPasswordVisible ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
            aria-pressed={isPasswordVisible}
            className="absolute end-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isPasswordVisible ? (
              <EyeOff aria-hidden="true" className="size-4" />
            ) : (
              <Eye aria-hidden="true" className="size-4" />
            )}
          </button>
        </div>
      </div>

      <SignInButton />
    </form>
  )
}

function SignInButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
      {pending ? 'جارٍ تسجيل الدخول...' : 'تسجيل الدخول'}
    </button>
  )
}
