'use client'

import { RefreshCw, TriangleAlert } from 'lucide-react'
import { EmptyState } from '@/components/empty-state'
import { buttonClasses } from '@/lib/button-styles'

export default function CatalogError({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <EmptyState
        icon={TriangleAlert}
        title="تعذّر تحميل المنتجات"
        description="حدث خطأ أثناء تحميل الكتالوج. حاول مرة أخرى بعد قليل."
      >
        <button type="button" onClick={reset} className={buttonClasses()}>
          <RefreshCw aria-hidden="true" className="size-4" />
          إعادة المحاولة
        </button>
      </EmptyState>
    </div>
  )
}
