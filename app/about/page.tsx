import type { Metadata } from 'next'
import { SectionHeading } from '@/components/section-heading'
import { BUSINESS } from '@/lib/site'

export const metadata: Metadata = {
  title: 'من نحن',
  description: 'تعرف على إدريس للمفروشات ومنتجاتنا من الملايات والألحفة والمنسوجات المنزلية.',
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-10 sm:px-6 lg:py-14">
      <SectionHeading id="about-title" title="من نحن" />
      <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
        <p>
          {BUSINESS.name} متجر متخصص في المفروشات والمنسوجات المنزلية، نقدّم تشكيلة تشمل ملايات السرير والألحفة
          والبطاطين والكوفرتات والدفايات والفوط والبرانس ومفروشات الزينة.
        </p>
        <p>
          نختار منتجاتنا بعناية من حيث الخامة والراحة والشكل، لنساعدك على تجهيز بيت يشعرك بالدفء والأناقة في كل
          فصل من فصول السنة.
        </p>
        <p>
          يمكنك تصفح المنتجات وإضافتها إلى السلة، ثم إرسال طلبك مباشرة عبر واتساب ليتواصل معك فريقنا لتأكيد
          التفاصيل.
        </p>
      </div>
    </div>
  )
}
