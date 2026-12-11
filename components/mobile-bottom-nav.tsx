'use client'

import { Home, Info, LayoutGrid, Phone, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCart } from '@/components/cart/cart-provider'
import { formatNumber } from '@/lib/format'
import { cn } from '@/lib/utils'

const BOTTOM_NAV_ITEMS = [
  { href: '/', label: 'الرئيسية', Icon: Home },
  { href: '/products', label: 'المنتجات', Icon: LayoutGrid },
  { href: '/cart', label: 'السلة', Icon: ShoppingBag, isCart: true },
  { href: '/about', label: 'من نحن', Icon: Info },
  { href: '/contact', label: 'تواصل معنا', Icon: Phone },
] as const

function isActivePath(pathname: string, href: string): boolean {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}

export function MobileBottomNav() {
  const pathname = usePathname()
  const { itemCount } = useCart()

  if (pathname.startsWith('/admin')) return null

  return (
    <nav
      aria-label="التنقل السفلي"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur supports-[backdrop-filter]:bg-background/85 lg:hidden"
    >
      <ul className="mx-auto grid h-16 max-w-lg grid-cols-5">
        {BOTTOM_NAV_ITEMS.map((item) => {
          const isActive = isActivePath(pathname, item.href)
          const showBadge = 'isCart' in item && item.isCart && itemCount > 0

          return (
            <li key={item.href} className="flex">
              <Link
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                aria-label={
                  showBadge ? `${item.label}، ${formatNumber(itemCount)} قطعة` : item.label
                }
                className={cn(
                  'relative flex flex-1 flex-col items-center justify-center gap-1 px-1 text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
                  isActive ? 'font-bold text-primary' : 'font-medium text-muted-foreground hover:text-foreground',
                )}
              >
                <span
                  className={cn(
                    'relative flex h-7 w-11 items-center justify-center rounded-full transition-colors',
                    isActive && 'bg-primary/10',
                  )}
                >
                  <item.Icon aria-hidden="true" className="size-5" />
                  {showBadge && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-1 end-0.5 flex min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold leading-4 text-primary-foreground"
                    >
                      {formatNumber(itemCount)}
                    </span>
                  )}
                </span>
                <span className="truncate">{item.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
