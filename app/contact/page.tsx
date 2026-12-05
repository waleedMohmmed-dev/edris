import { MapPin, MessageCircle, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import { FacebookIcon } from '@/components/icons'
import { SectionHeading } from '@/components/section-heading'
import { buttonClasses } from '@/lib/button-styles'
import { BUSINESS } from '@/lib/site'
import { getWhatsAppUrl } from '@/lib/whatsapp'

export const metadata: Metadata = {
  title: 'تواصل معنا',
  description: 'تواصل مع إدريس للمفروشات عبر الهاتف أو واتساب أو فيسبوك، وزر فرعنا في كوم حمادة.',
}

const contactCardClass = 'flex items-start gap-4 rounded-2xl border border-border bg-background p-5'

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:py-14">
      <SectionHeading
        id="contact-title"
        title="تواصل معنا"
        description="نسعد بتواصلك لأي استفسار عن المنتجات أو الطلبات."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <ul className="space-y-4">
          <li className={contactCardClass}>
            <Phone aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
            <div className="space-y-1">
              <h2 className="font-bold">الهاتف</h2>
              <a href={BUSINESS.phoneHref} dir="ltr" className="text-muted-foreground hover:text-primary">
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </li>
          <li className={contactCardClass}>
            <MessageCircle aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
            <div className="space-y-1">
              <h2 className="font-bold">واتساب</h2>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="text-muted-foreground hover:text-primary"
              >
                {BUSINESS.whatsappDisplay}
              </a>
            </div>
          </li>
          <li className={contactCardClass}>
            <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
            <div className="space-y-1">
              <h2 className="font-bold">العنوان</h2>
              <p className="leading-relaxed text-muted-foreground">{BUSINESS.address}</p>
              <a
                href={BUSINESS.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-primary hover:underline"
              >
                الحصول على الاتجاهات
              </a>
            </div>
          </li>
          <li className={contactCardClass}>
            <FacebookIcon className="mt-1 size-5 shrink-0 text-primary" />
            <div className="space-y-1">
              <h2 className="font-bold">فيسبوك</h2>
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: 'ghost' })}
              >
                زيارة صفحتنا
              </a>
            </div>
          </li>
        </ul>

        <div className="overflow-hidden rounded-2xl border border-border bg-muted">
          <iframe
            src={BUSINESS.mapsEmbedUrl}
            title="موقع إدريس للمفروشات على الخريطة"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-square w-full min-h-80 border-0 lg:h-full"
          />
        </div>
      </div>
    </div>
  )
}
