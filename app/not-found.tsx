import { PackageSearch } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { EmptyState } from '@/components/empty-state'
import { buttonClasses } from '@/lib/button-styles'

export const metadata: Metadata = {
  title: 'الصفحة غير موجودة',
}

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
      <EmptyState
        icon={PackageSearch}
        title="عذرًا، الصفحة غير موجودة"
        description="ربما تم نقل الرابط أو حذفه. يمكنك العودة إلى المتجر وتصفح المنتجات."
      >
        <Link href="/products" className={buttonClasses({ size: 'lg' })}>
          تصفح المنتجات
        </Link>
      </EmptyState>
    </div>
  )
}
