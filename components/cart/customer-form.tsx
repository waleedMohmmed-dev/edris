'use client'

import type { ChangeEvent, FormEvent } from 'react'
import { buttonClasses } from '@/lib/button-styles'
import type { CustomerDetails, CustomerErrors, CustomerField } from '@/lib/checkout'
import { cn } from '@/lib/utils'

type CustomerFormProps = {
  values: CustomerDetails
  errors: CustomerErrors
  onChange: (field: CustomerField, value: string) => void
  onSubmit: () => void
}

const inputClass =
  'w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-danger'

export function CustomerForm({ values, errors, onChange, onSubmit }: CustomerFormProps) {
  function handleChange(field: CustomerField) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(field, event.target.value)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-5" aria-label="بيانات الطلب">
      <Field id="customer-name" label="الاسم بالكامل" error={errors.name}>
        <input
          id="customer-name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={handleChange('name')}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'customer-name-error' : undefined}
          className={inputClass}
        />
      </Field>

      <Field id="customer-phone" label="رقم الهاتف" error={errors.phone} hint="مثال: 01012345678">
        <input
          id="customer-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          dir="ltr"
          value={values.phone}
          onChange={handleChange('phone')}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? 'customer-phone-error' : 'customer-phone-hint'}
          className={cn(inputClass, 'text-start')}
        />
      </Field>

      <Field id="customer-address" label="عنوان التوصيل" error={errors.address}>
        <textarea
          id="customer-address"
          name="address"
          autoComplete="street-address"
          rows={3}
          value={values.address}
          onChange={handleChange('address')}
          aria-invalid={Boolean(errors.address)}
          aria-describedby={errors.address ? 'customer-address-error' : undefined}
          className={cn(inputClass, 'resize-y')}
        />
      </Field>

      <Field id="customer-notes" label="ملاحظات (اختياري)" error={errors.notes}>
        <textarea
          id="customer-notes"
          name="notes"
          rows={2}
          value={values.notes}
          onChange={handleChange('notes')}
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={errors.notes ? 'customer-notes-error' : undefined}
          className={cn(inputClass, 'resize-y')}
        />
      </Field>

      <button type="submit" className={buttonClasses({ size: 'lg', fullWidth: true })}>
        إرسال الطلب عبر واتساب
      </button>
    </form>
  )
}

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-bold">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-sm font-bold text-danger">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-sm text-muted-foreground">
            {hint}
          </p>
        )
      )}
    </div>
  )
}
