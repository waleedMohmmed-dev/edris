'use client'

import { Menu, MessageCircle, ShoppingBag, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useCart } from '@/components/cart/cart-provider'
import { FacebookIcon } from '@/components/icons'
import { SiteLogo } from '@/components/site-logo'
import { SiteSearchForm } from '@/components/site-search-form'
import { formatNumber } from '@/lib/format'
import { BUSINESS, NAV_LINKS } from '@/lib/site'
import { getWhatsAppUrl } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'

const MOBILE_MENU_ID = 'mobile-navigation'

const iconButtonClass =
  'relative flex size-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

function isActivePath(pathname: string, href: string): boolean {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}

export function SiteHeader() {
  const pathname = usePathname()
  const { itemCount } = useCart()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  if (pathname.startsWith('/admin')) return null

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:gap-6">
        <Link
          href="/"
          aria-label="إدريس للمفروشات - الصفحة الرئيسية"
          className="shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <SiteLogo priority />
        </Link>

        <Link
          href="/admin/login"
          className="inline-flex h-9 shrink-0 items-center rounded-full bg-primary px-3 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-4 sm:text-sm"
        >
          Admin Panel
        </Link>

        <nav aria-label="القائمة الرئيسية" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = isActivePath(pathname, link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'rounded-full px-4 py-2 text-sm font-bold transition-colors',
                      isActive ? 'bg-primary/10 text-primary' : 'text-foreground hover:text-primary',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <SiteSearchForm className="hidden max-w-xs flex-1 md:flex lg:max-w-sm" />

        <div className="ms-auto flex items-center gap-1 sm:gap-2">
          <a
            href={BUSINESS.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="صفحة إدريس على فيسبوك"
            className={cn(iconButtonClass, 'hidden sm:flex')}
          >
            <FacebookIcon className="size-5" />
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="الطلب عبر واتساب"
            className={iconButtonClass}
          >
            <MessageCircle aria-hidden="true" className="size-5" />
          </a>
          <Link
            href="/cart"
            aria-label={`سلة التسوق، ${formatNumber(itemCount)} قطعة`}
            className={iconButtonClass}
          >
            <ShoppingBag aria-hidden="true" className="size-5" />
            {itemCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute -end-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-bold leading-5 text-primary-foreground"
              >
                {formatNumber(itemCount)}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={isMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className={cn(iconButtonClass, 'lg:hidden')}
          >
            {isMenuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      <div className="border-t border-border px-4 py-3 md:hidden">
        <SiteSearchForm />
      </div>

      <nav
        id={MOBILE_MENU_ID}
        aria-label="القائمة للهواتف"
        className={cn('border-t border-border bg-background px-4 py-3 lg:hidden', isMenuOpen ? 'block' : 'hidden')}
      >
        <ul className="space-y-1">
          {NAV_LINKS.map((link) => {
            const isActive = isActivePath(pathname, link.href)
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'block rounded-xl px-4 py-3 font-bold transition-colors',
                    isActive ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-muted',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
