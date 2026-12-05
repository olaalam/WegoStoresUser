import { resolveSubdomain } from '@/lib/tenant'
import { useGet } from './useGet'
import { ENDPOINTS } from '@/lib/endpoints'
import { useLocaleStore } from '@/stores/useLocaleStore'

const NAV_BY_LANG = {
  ar: [
    { label: 'الرئيسية', href: '/' },
    { label: 'التصنيفات', href: '/categories' },
    { label: 'الماركات', href: '/brands' },
    { label: 'العروض', href: '/offers', badge: 'عروض' },
    { label: 'تتبع الطلب', href: '/order-tracking' },
    { label: 'من نحن', href: '/about-us' },
    { label: 'تواصل معنا', href: '/contact' },
  ],
  en: [
    { label: 'Home', href: '/' },
    { label: 'Categories', href: '/categories' },
    { label: 'Brands', href: '/brands' },
    { label: 'Offers', href: '/offers', badge: 'Sale' },
    { label: 'Track Order', href: '/order-tracking' },
    { label: 'About', href: '/about-us' },
    { label: 'Contact', href: '/contact' },
  ],
}

export function useSiteConfig() {
  const lang = useLocaleStore((state) => state.lang)
  const subdomain = resolveSubdomain()
  const settingsQuery = useGet({
    queryKey: ['public-settings'],
    url: ENDPOINTS.storefront.settings,
  })
  const settings = settingsQuery.data?.settings
  const storeName = settings?.brand_name || subdomain || 'WegoStores'

  return {
    data: {
      storeName,
      currency: settings?.currency || 'EGP',
      logo: settings?.logo || null,
      mapUrl: settings?.map_url || null,
      socialLinks: {
        whatsapp: settings?.whatsapp || null,
        instagram: settings?.instagram || null,
        tiktok: settings?.tiktok || null,
        facebook: settings?.facebook || null,
      },
      reviewActive: settings?.review_active === true,
      announcementBar: {
        enabled: true,
        text:
          lang === 'ar'
            ? 'تسوق أحدث العروض والخصومات الفورية من المتجر'
            : 'Discover the latest flash discounts & featured collections',
        ctaLabel: lang === 'ar' ? 'تصفح العروض' : 'View Offers',
        ctaHref: '/offers',
      },
      navigation: NAV_BY_LANG[lang] || NAV_BY_LANG.en,
      footer: {
        description:
          lang === 'ar'
            ? 'متجر إلكتروني متكامل مدعوم بواجهة API ديناميكية للسكاشن والمنتجات والطلبات.'
            : 'Dynamic multi-tenant e-commerce storefront powered by real-time APIs.',
        columns:
          lang === 'ar'
            ? [
                {
                  title: 'التسوق',
                  links: [
                    { label: 'التصنيفات', href: '/categories' },
                    { label: 'الماركات', href: '/brands' },
                    { label: 'العروض والخصومات', href: '/offers' },
                    { label: 'سلة التسوق', href: '/cart' },
                  ],
                },
                {
                  title: 'حسابي والطلبات',
                  links: [
                    { label: 'عناويني', href: '/addresses' },
                    { label: 'تتبع الطلب', href: '/order-tracking' },
                    { label: 'إتمام الطلب', href: '/checkout' },
                    { label: 'تواصل معنا', href: '/contact' },
                  ],
                },
                {
                  title: 'معلومات قانونية',
                  links: [
                    { label: 'من نحن', href: '/about-us' },
                    { label: 'سياسة الخصوصية', href: '/privacy-policy' },
                    { label: 'الشروط والأحكام', href: '/terms-and-conditions' },
                  ],
                },
              ]
            : [
                {
                  title: 'Store',
                  links: [
                    { label: 'Categories', href: '/categories' },
                    { label: 'Brands', href: '/brands' },
                    { label: 'Offers & Discounts', href: '/offers' },
                    { label: 'Cart', href: '/cart' },
                  ],
                },
                {
                  title: 'Customer',
                  links: [
                    { label: 'My Addresses', href: '/addresses' },
                    { label: 'Track Order', href: '/order-tracking' },
                    { label: 'Checkout', href: '/checkout' },
                    { label: 'Contact Us', href: '/contact' },
                  ],
                },
                {
                  title: 'Legal',
                  links: [
                    { label: 'About Us', href: '/about-us' },
                    { label: 'Privacy Policy', href: '/privacy-policy' },
                    { label: 'Terms & Conditions', href: '/terms-and-conditions' },
                  ],
                },
              ],
        contact: {
          email: 'support@wegostores.com',
          phone: settings?.whatsapp || '+20 100 555 0199',
          address: settings?.address ||
            (lang === 'ar' ? 'القرية الذكية، الجيزة، مصر' : 'Smart Village, Giza, Egypt'),
          mapUrl: settings?.map_url || null,
          workingHours:
            lang === 'ar' ? 'السبت – الخميس، 9 صباحًا – 10 مساءً' : 'Sat – Thu, 9:00 AM – 10:00 PM',
        },
      },
    },
    isLoading: settingsQuery.isLoading,
  }
}
