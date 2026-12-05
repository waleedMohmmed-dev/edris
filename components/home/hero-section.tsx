import Image from 'next/image'
import Link from 'next/link'
import { buttonClasses } from '@/lib/button-styles'

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="bg-surface">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20 lg:py-28">
        <div className="space-y-6 text-center md:text-start">
          <p className="inline-flex rounded-full bg-accent/30 px-4 py-1.5 text-sm font-bold text-secondary">
            مفروشات منزلية مختارة بعناية
          </p>
          <h1 id="hero-title" className="text-4xl font-extrabold leading-tight text-balance sm:text-5xl lg:text-6xl">
            راحتك تبدأ من السرير
          </h1>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-muted-foreground md:mx-0">
            ملايات وألحفة وبطاطين وكوفرتات ومنسوجات منزلية بألوان هادئة وخامات مريحة تناسب كل بيت.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Link href="/products" className={buttonClasses({ size: 'lg' })}>
              تسوّق الآن
            </Link>
            <Link href="/best-sellers" className={buttonClasses({ variant: 'outline', size: 'lg' })}>
              الأكثر طلبًا
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted shadow-lg">
          <Image
            src="/images/hero-bedroom.png"
            alt="غرفة نوم مرتبة بملايات وألحفة من إدريس للمفروشات"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
