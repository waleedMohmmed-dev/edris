import { normalizePhone, type CustomerDetails } from './checkout'
import { formatNumber } from './format'
import { BUSINESS } from './site'

export type OrderLine = {
  productName: string
  colorName: string
  quantity: number
  unitPrice: number
}

export function buildOrderMessage(customer: CustomerDetails, lines: readonly OrderLine[]): string {
  const total = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0)

  const productLines = lines.flatMap((line, index) => [
    `${index + 1}. ${line.productName}`,
    `اللون: ${line.colorName}`,
    `الكمية: ${formatNumber(line.quantity)}`,
    `سعر القطعة: ${formatNumber(line.unitPrice)} جنيه`,
    '',
  ])

  return [
    'مرحبًا، أريد تأكيد طلب جديد من متجر إدريس للمفروشات.',
    '',
    'بيانات العميل:',
    `الاسم: ${customer.name.trim()}`,
    `رقم الهاتف: ${normalizePhone(customer.phone)}`,
    `عنوان التوصيل: ${customer.address.trim()}`,
    '',
    'تفاصيل الطلب:',
    '',
    ...productLines,
    `الإجمالي: ${formatNumber(total)} جنيه`,
    '',
    'ملاحظات:',
    customer.notes.trim() || 'لا توجد',
    '',
    'يرجى التواصل معي لتأكيد الطلب.',
  ].join('\n')
}

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
