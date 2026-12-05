export type CustomerDetails = {
  name: string
  phone: string
  address: string
  notes: string
}

export type CustomerField = keyof CustomerDetails

export const CUSTOMER_FIELDS: readonly CustomerField[] = ['name', 'phone', 'address', 'notes']

export type CustomerErrors = Partial<Record<CustomerField, string>>

export const EMPTY_CUSTOMER: CustomerDetails = {
  name: '',
  phone: '',
  address: '',
  notes: '',
}

const EGYPTIAN_MOBILE_PATTERN = /^(\+20|0020|0)?1[0125]\d{8}$/

export function normalizePhone(phone: string): string {
  return phone.replace(/[\s-]/g, '')
}

export function validateCustomer(details: CustomerDetails): CustomerErrors {
  const errors: CustomerErrors = {}

  if (details.name.trim().length < 3) {
    errors.name = 'أدخل الاسم بالكامل (3 أحرف على الأقل)'
  }
  if (!EGYPTIAN_MOBILE_PATTERN.test(normalizePhone(details.phone))) {
    errors.phone = 'أدخل رقم هاتف مصري صحيح، مثال: 01012345678'
  }
  if (details.address.trim().length < 10) {
    errors.address = 'أدخل عنوان التوصيل بالتفصيل (10 أحرف على الأقل)'
  }
  if (details.notes.length > 500) {
    errors.notes = 'الملاحظات لا تتجاوز 500 حرف'
  }

  return errors
}
