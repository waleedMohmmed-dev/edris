const BUSINESS_ADDRESS =
  'كوم حمادة، مركز كوم حمادة، QP74+85G، بيبان، مركز كوم حمادة، محافظة البحيرة 5764562، مصر'

export const BUSINESS = {
  name: 'إدريس للمفروشات',
  address: BUSINESS_ADDRESS,
  phoneDisplay: '015 55484499',
  phoneHref: 'tel:+201555484499',
  whatsappDisplay: '+20 11 25880250',
  whatsappNumber: '201125880250',
  facebookUrl: 'https://web.facebook.com/Furnituredris/?_rdc=1&_rdr#',
  mapsEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(BUSINESS_ADDRESS)}&output=embed`,
  mapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BUSINESS_ADDRESS)}`,
} as const

export const NAV_LINKS = [
  { href: '/', label: 'الرئيسية' },
  { href: '/products', label: 'جميع المنتجات' },
  { href: '/best-sellers', label: 'الأكثر طلبًا' },
  { href: '/about', label: 'من نحن' },
  { href: '/contact', label: 'تواصل معنا' },
] as const
