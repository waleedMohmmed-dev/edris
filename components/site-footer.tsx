import { MapPin, MessageCircle, Phone } from 'lucide-react'
import Link from 'next/link'
import { FacebookIcon } from '@/components/icons'
import { SiteLogo } from '@/components/site-logo'
import { BUSINESS, NAV_LINKS } from '@/lib/site'
import { getWhatsAppUrl } from '@/lib/whatsapp'

const socialLinkClass =
  'flex size-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

const contactLinkClass = 'inline-flex items-start gap-3 leading-relaxed transition-colors hover:text-primary'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface pb-16 lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div className="space-y-5">
          <SiteLogo />
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            إدريس للمفروشات متجر متخصص في المفروشات والمنسوجات المنزلية، نقدّم تشكيلة مختارة لكل بيت.
          </p>
          <div className="flex items-center gap-2">
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="صفحة إدريس على فيسبوك"
              className={socialLinkClass}
            >
              <FacebookIcon className="size-5" />
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="الطلب عبر واتساب"
              className={socialLinkClass}
            >
              <MessageCircle aria-hidden="true" className="size-5" />
            </a>
            <a href={BUSINESS.phoneHref} aria-label="اتصل بإدريس للمفروشات" className={socialLinkClass}>
              <Phone aria-hidden="true" className="size-5" />
            </a>
          </div>
        </div>

        <nav aria-labelledby="footer-links-title" className="space-y-4">
          <h2 id="footer-links-title" className="text-lg font-extrabold">
            روابط سريعة
          </h2>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-muted-foreground transition-colors hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div aria-labelledby="footer-contact-title" className="space-y-4">
          <h2 id="footer-contact-title" className="text-lg font-extrabold">
            تواصل معنا
          </h2>
          <ul className="space-y-4 text-muted-foreground">
            <li>
              <a href={BUSINESS.phoneHref} className={contactLinkClass}>
                <Phone aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                <span dir="ltr">{BUSINESS.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className={contactLinkClass}>
                <MessageCircle aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                <span dir="ltr">{BUSINESS.whatsappDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={BUSINESS.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={contactLinkClass}
              >
                <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                <span>{BUSINESS.address}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-border px-4 py-5 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} إدريس للمفروشات. جميع الحقوق محفوظة.
      </p>
    </footer>
  )
}
