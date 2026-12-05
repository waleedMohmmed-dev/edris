import type { Metadata } from 'next'
import { BrandIntro } from '@/components/home/brand-intro'
import { HeroSection } from '@/components/home/hero-section'

export const metadata: Metadata = {
  title: 'الرئيسية',
  description: 'تسوّق ملايات وألحفة وبطاطين وكوفرتات ومنسوجات منزلية من إدريس للمفروشات.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandIntro />
    </>
  )
}
