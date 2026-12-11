import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Tajawal } from 'next/font/google'
import { CartProvider } from '@/components/cart/cart-provider'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Toaster } from '@/components/toaster'
import './globals.css'

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-tajawal',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'إدريس للمفروشات والمنسوجات',
    template: '%s | إدريس للمفروشات',
  },
  description:
    'إدريس للمفروشات: ملايات سرير وألحفة وبطاطين وكوفرتات ومنسوجات منزلية. تسوّق بسهولة واطلب عبر واتساب.',
  icons: {
    icon: '/images/logo.webp',
    apple: '/images/logo.webp',
  },
}

export const viewport: Viewport = {
  themeColor: '#08808c',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} bg-background`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <CartProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-background focus:px-4 focus:py-2 focus:font-bold focus:shadow-md"
          >
            انتقل إلى المحتوى
          </a>
          <SiteHeader />
          <main id="main-content" className="w-full min-w-0 flex-1">
            {children}
          </main>
          <SiteFooter />
          <MobileBottomNav />
        </CartProvider>
        <Toaster />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
