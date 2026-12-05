import { MessageCircle, Layers, Sparkles } from 'lucide-react'
import { BUSINESS } from '@/lib/site'
import { getWhatsAppUrl } from '@/lib/whatsapp'

const FEATURES = [
  {
    icon: Layers,
    title: 'خامات مختارة',
    description: 'قطن وساتان وكتان وميكروفايبر بمعايير تهتم بالراحة والمتانة.',
  },
  {
    icon: Sparkles,
    title: 'تشكيلة متنوعة',
    description: 'من ملايات السرير إلى البرانس والفوط، كل ما يحتاجه بيتك في مكان واحد.',
  },
  {
    icon: MessageCircle,
    title: 'طلب سهل عبر واتساب',
    description: 'اختر منتجاتك وأرسل طلبك مباشرة، وفريقنا يؤكد التفاصيل معك.',
  },
] as const

export function BrandIntro() {
  return (
    <section aria-labelledby="brand-intro-title" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-2xl space-y-4 text-center">
        <h2 id="brand-intro-title" className="text-2xl font-extrabold text-balance sm:text-3xl">
          إدريس للمفروشات، لبيت أكثر دفئًا
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          نختار لكم منسوجات منزلية تجمع بين الجمال والراحة، ونسعد بخدمتكم في {BUSINESS.name} بالبحيرة.
        </p>
      </div>

      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {FEATURES.map((feature) => (
          <li key={feature.title} className="space-y-3 rounded-2xl border border-border bg-background p-6">
            <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <feature.icon aria-hidden="true" className="size-6" />
            </span>
            <h3 className="text-lg font-bold">{feature.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{feature.description}</p>
          </li>
        ))}
      </ul>

      <div className="mt-12 flex justify-center">
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-primary px-6 font-bold text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <MessageCircle aria-hidden="true" className="size-5" />
          تواصل معنا على واتساب
        </a>
      </div>
    </section>
  )
}
