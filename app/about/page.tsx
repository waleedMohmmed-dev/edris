import { Layers, MapPin, MessageCircle, PackageCheck, Phone, ShieldCheck, ShoppingBag, Sparkles } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { buttonClasses } from '@/lib/button-styles'
import { BUSINESS } from '@/lib/site'
import { getWhatsAppUrl } from '@/lib/whatsapp'

export const metadata: Metadata = {
  title: 'من نحن',
  description: 'تعرف على إدريس للمفروشات ومنتجاتنا من الملايات والألحفة والمنسوجات المنزلية.',
}

const VALUES = [
  {
    icon: Layers,
    title: 'خامات مختارة بعناية',
    description: 'ننتقي خامات من القطن والساتان والكتان والميكروفايبر تمنحك ملمسًا مريحًا وجودة تدوم مع الاستخدام.',
  },
  {
    icon: Sparkles,
    title: 'تشكيلة تناسب كل بيت',
    description: 'من ملايات السرير والألحفة والبطاطين إلى الكوفرتات والدفايات والفوط والبرانس لكل فصول السنة.',
  },
  {
    icon: ShieldCheck,
    title: 'وضوح وثقة في التعامل',
    description: 'أسعار وخصومات واضحة، ومتابعة مباشرة معك لتأكيد تفاصيل الطلب قبل الشحن والتوصيل.',
  },
] as const

const ORDER_STEPS = [
  {
    step: '1',
    icon: ShoppingBag,
    title: 'اختر منتجاتك',
    description: 'تصفح المنتجات واختر اللون والكمية المناسبة لبيتك بسهولة.',
  },
  {
    step: '2',
    icon: PackageCheck,
    title: 'راجع سلة التسوق',
    description: 'أضف اختياراتك إلى السلة وشاهد الإجمالي وأدخل بيانات التوصيل.',
  },
  {
    step: '3',
    icon: MessageCircle,
    title: 'أرسل الطلب عبر واتساب',
    description: 'تُرسل تفاصيل طلبك مباشرة لفريقنا عبر واتساب لتأكيد الطلب فورًا.',
  },
] as const

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:space-y-16 lg:py-14">
      <section
        aria-labelledby="about-title"
        className="overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-10 lg:p-12"
      >
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-5">
            <span className="inline-flex rounded-full bg-accent/30 px-4 py-1.5 text-sm font-bold text-secondary">
              من نحن
            </span>
            <h1 id="about-title" className="text-3xl font-extrabold leading-tight text-balance sm:text-4xl">
              {BUSINESS.name}.. راحة بيتك تبدأ من التفاصيل
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {BUSINESS.name} متجر متخصص في المفروشات والمنسوجات المنزلية، نقدّم تشكيلة مختارة تشمل ملايات السرير
              والألحفة والبطاطين والكوفرتات والدفايات والفوط والبرانس ومفروشات الزينة.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              نحرص على الجمع بين الخامة المريحة والتصميم الهادئ والسعر المناسب، لنساعدك على تجهيز بيت يشعرك بالدفء
              والأناقة في كل فصل من فصول السنة.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/products" className={buttonClasses({ size: 'lg' })}>
                تصفح المنتجات
              </Link>
              <Link href="/contact" className={buttonClasses({ variant: 'outline', size: 'lg' })}>
                تواصل معنا
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted shadow-md">
            <Image
              src="/images/hero-bedroom.jpg"
              alt="مفروشات وألحفة إدريس للمفروشات"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="values-title" className="space-y-6">
        <div className="space-y-2 text-center">
          <h2 id="values-title" className="text-2xl font-extrabold sm:text-3xl">
            لماذا يختارنا عملاؤنا؟
          </h2>
          <p className="text-muted-foreground">نركز على الجودة والراحة وسهولة الطلب في كل خطوة.</p>
        </div>

        <ul className="grid gap-6 md:grid-cols-3">
          {VALUES.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-6 shadow-sm"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <item.icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="text-lg font-extrabold text-foreground">{item.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how-it-works-title" className="rounded-3xl border border-border bg-surface p-6 sm:p-10">
        <div className="mb-8 space-y-2 text-center">
          <h2 id="how-it-works-title" className="text-2xl font-extrabold sm:text-3xl">
            كيف تطلب بسهولة؟
          </h2>
          <p className="text-muted-foreground">ثلاث خطوات بسيطة من اختيار المنتج حتى تأكيد الطلب.</p>
        </div>

        <ol className="grid gap-5 md:grid-cols-3">
          {ORDER_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-background p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <item.icon aria-hidden="true" className="size-5" />
                </span>
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-muted text-sm font-extrabold text-secondary tabular-nums">
                  {item.step}
                </span>
              </div>
              <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="about-contact-title"
        className="flex flex-col gap-6 rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8 lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="space-y-3">
          <h2 id="about-contact-title" className="text-xl font-extrabold text-foreground sm:text-2xl">
            يسعدنا تواصلك وزيارتك لفرعنا
          </h2>
          <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
            <span>{BUSINESS.address}</span>
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses({ size: 'lg' })}
          >
            <MessageCircle aria-hidden="true" className="size-5" />
            تواصل عبر واتساب
          </a>
          <a href={BUSINESS.phoneHref} className={buttonClasses({ variant: 'outline', size: 'lg' })}>
            <Phone aria-hidden="true" className="size-5" />
            <span dir="ltr">{BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </section>
    </div>
  )
}
