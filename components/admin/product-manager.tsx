'use client'

import { ImageOff, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import { ConfirmDeleteDialog } from '@/components/admin/confirm-delete-dialog'
import { ProductFormDialog } from '@/components/admin/product-form-dialog'
import type { AdminProduct } from '@/lib/admin/product-validation'
import { formatEgp, formatNumber } from '@/lib/format'
import { calculateFinalPrice } from '@/lib/pricing'
import { cn } from '@/lib/utils'

type ProductManagerProps = {
  products: AdminProduct[]
  loadFailed: boolean
}

type FormTarget = { product: AdminProduct | null }

const iconButtonClass =
  'inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function ProductManager({ products, loadFailed }: ProductManagerProps) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [formTarget, setFormTarget] = useState<FormTarget | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<AdminProduct | null>(null)

  const visibleProducts = useMemo(() => {
    const term = query.trim().toLowerCase()
    return term ? products.filter((product) => product.title.toLowerCase().includes(term)) : products
  }, [products, query])

  const refreshProducts = () => router.refresh()

  return (
    <section
      aria-labelledby="products-heading"
      className="min-w-0 space-y-4 rounded-2xl border border-border bg-background p-4 sm:p-6"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <h2 id="products-heading" className="text-xl font-bold text-foreground">
          المنتجات
        </h2>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative block sm:w-72">
            <span className="sr-only">ابحث باسم المنتج</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ابحث باسم المنتج"
              className="h-10 w-full rounded-xl border border-border bg-background ps-9 pe-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          <button
            type="button"
            onClick={() => setFormTarget({ product: null })}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Plus aria-hidden="true" className="size-4" />
            إضافة منتج
          </button>
        </div>
      </div>

      {loadFailed ? (
        <p role="alert" className="rounded-xl bg-muted px-4 py-6 text-center text-sm font-bold text-danger">
          تعذّر تحميل المنتجات من قاعدة البيانات. حدّث الصفحة وحاول مرة أخرى.
        </p>
      ) : products.length === 0 ? (
        <p className="rounded-xl bg-muted px-4 py-6 text-center text-sm text-muted-foreground">
          لا توجد منتجات بعد. أضف أول منتج للمتجر.
        </p>
      ) : visibleProducts.length === 0 ? (
        <p className="rounded-xl bg-muted px-4 py-6 text-center text-sm text-muted-foreground">
          لا توجد منتجات تطابق البحث.
        </p>
      ) : (
        <>
          <ul className="space-y-3 md:hidden">
            {visibleProducts.map((product) => (
              <li
                key={product.id}
                className="flex items-center gap-3 rounded-xl border border-border bg-background p-3"
              >
                {product.image_url ? (
                  <img
                    src={product.image_url}
                    alt=""
                    loading="lazy"
                    className="size-14 shrink-0 rounded-lg bg-muted object-cover"
                  />
                ) : (
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <ImageOff aria-hidden="true" className="size-5" />
                  </span>
                )}
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="truncate font-bold text-foreground">{product.title}</p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span className="font-bold tabular-nums text-primary">
                      {formatEgp(calculateFinalPrice(product.price, product.discount))}
                    </span>
                    {product.discount > 0 && (
                      <span className="text-muted-foreground tabular-nums">
                        خصم {formatNumber(product.discount)}%
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setFormTarget({ product })}
                    aria-label={`تعديل ${product.title}`}
                    className={iconButtonClass}
                  >
                    <Pencil aria-hidden="true" className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(product)}
                    aria-label={`حذف ${product.title}`}
                    className={cn(iconButtonClass, 'hover:text-danger')}
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="hidden w-full max-w-full overflow-x-auto md:block">
            <table className="w-full min-w-[640px] text-start text-sm">
              <caption className="sr-only">قائمة المنتجات</caption>
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th scope="col" className="px-3 py-3 text-start font-bold">
                    الصورة
                  </th>
                  <th scope="col" className="px-3 py-3 text-start font-bold">
                    المنتج
                  </th>
                  <th scope="col" className="px-3 py-3 text-start font-bold">
                    السعر
                  </th>
                  <th scope="col" className="px-3 py-3 text-start font-bold">
                    الخصم
                  </th>
                  <th scope="col" className="px-3 py-3 text-start font-bold">
                    بعد الخصم
                  </th>
                  <th scope="col" className="px-3 py-3 text-end font-bold">
                    <span className="sr-only">الإجراءات</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleProducts.map((product) => (
                  <tr key={product.id} className="border-b border-border last:border-0">
                    <td className="px-3 py-3">
                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          alt=""
                          loading="lazy"
                          className="size-14 rounded-lg bg-muted object-cover"
                        />
                      ) : (
                        <span className="flex size-14 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                          <ImageOff aria-hidden="true" className="size-5" />
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3 font-bold text-foreground">{product.title}</td>
                    <td className="px-3 py-3 tabular-nums text-foreground">{formatEgp(product.price)}</td>
                    <td className="px-3 py-3 tabular-nums text-foreground">{formatNumber(product.discount)}%</td>
                    <td className="px-3 py-3 font-bold tabular-nums text-primary">
                      {formatEgp(calculateFinalPrice(product.price, product.discount))}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => setFormTarget({ product })}
                          aria-label={`تعديل ${product.title}`}
                          className={iconButtonClass}
                        >
                          <Pencil aria-hidden="true" className="size-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(product)}
                          aria-label={`حذف ${product.title}`}
                          className={cn(iconButtonClass, 'hover:text-danger')}
                        >
                          <Trash2 aria-hidden="true" className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {formTarget && (
        <ProductFormDialog
          product={formTarget.product}
          onClose={() => setFormTarget(null)}
          onSaved={refreshProducts}
        />
      )}
      {deleteTarget && (
        <ConfirmDeleteDialog
          product={deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onDeleted={refreshProducts}
        />
      )}
    </section>
  )
}
