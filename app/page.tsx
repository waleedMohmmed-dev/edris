import type { Metadata } from 'next'
import { BrandIntro } from '@/components/home/brand-intro'
import { HeroSection } from '@/components/home/hero-section'
import { HomeProductsSection } from '@/components/home/home-products-section'
import { getCatalogVersionServer, getProducts } from '@/lib/catalog'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'الرئيسية',
  description: 'تسوّق ملايات وألحفة وبطاطين وكوفرتات ومنسوجات منزلية من إدريس للمفروشات.',
}

const HOME_PRODUCTS_LIMIT = 6

export default async function HomePage() {
  const [products, catalogVersion] = await Promise.all([getProducts(), getCatalogVersionServer()])

  return (
    <>
      <HeroSection />
      <HomeProductsSection initialProducts={products} initialVersion={catalogVersion} limit={HOME_PRODUCTS_LIMIT} />
      <BrandIntro />
    </>
  )
}
