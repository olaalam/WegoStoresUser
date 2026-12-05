import { Flame, Heart, MessageCircle, PackageSearch, Percent, ReceiptText } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  BrandsStripSection,
  CategoriesGridSection,
  DynamicSectionRenderer,
  ProductsFeedSection,
} from '@/components/dynamic/DynamicSectionRenderer'
import { Skeleton } from '@/components/ui/skeleton'
import { ProductGridSkeleton } from '@/components/ecommerce/StoreKit'
import { useThemeAndSections } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { useLocaleStore } from '@/stores/useLocaleStore'

/* Quick links to the things shoppers look for most. Labels follow the active language. */
function getShortcuts(lang) {
  const ar = lang === 'ar'
  return [
    { to: '/offers', icon: Percent, label: ar ? 'العروض' : 'Offers', hint: ar ? 'خصومات الآن' : 'Live discounts' },
    { to: '/order-tracking', icon: PackageSearch, label: ar ? 'تتبع طلبك' : 'Track order', hint: ar ? 'برقم الطلب' : 'Use your order number' },
    { to: '/orders', icon: ReceiptText, label: ar ? 'طلباتي' : 'My orders', hint: ar ? 'السجل والحالة' : 'History and status' },
    { to: '/categories?wishlist=true', icon: Heart, label: ar ? 'المفضلة' : 'Wishlist', hint: ar ? 'منتجاتك المحفوظة' : 'Products you saved' },
    { to: '/contact', icon: MessageCircle, label: ar ? 'الدعم' : 'Help & support', hint: ar ? 'تواصل معنا' : 'Talk to our team' },
  ]
}

function ShortcutsBar({ lang }) {
  return (
    <nav
      aria-label={lang === 'ar' ? 'روابط سريعة' : 'Quick links'}
      className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5"
    >
      {getShortcuts(lang).map(({ to, icon: Icon, label, hint }) => (
        <Link
          key={to}
          to={to}
          className="group flex min-w-44 shrink-0 snap-start items-center gap-3 rounded-2xl border bg-card p-3.5 transition-all duration-200 hover:border-primary/40 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-safe:hover:-translate-y-0.5 sm:min-w-0"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold">{label}</span>
            <span className="block truncate text-xs text-muted-foreground">{hint}</span>
          </span>
        </Link>
      ))}
    </nav>
  )
}

export function HomePage() {
  const lang = useLocaleStore((state) => state.lang)
  const { theme, sections, isLoading } = useThemeAndSections({ page: 1, limit: 10 })

  if (isLoading) {
    return (
      <div className="space-y-10" aria-busy="true" aria-label="Loading store">
        <Skeleton className="h-72 w-full rounded-3xl" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 rounded-2xl" />
          ))}
        </div>
        <ProductGridSkeleton count={4} />
      </div>
    )
  }

  const sectionTypes = new Set(sections.map((s) => (s.type || s.name || '').toLowerCase()))

  return (
    <div data-theme-name={theme?.name || 'default'} className="space-y-12 sm:space-y-16">
      {/* Backend-driven sections (hero, banners...) come first, then the shortcuts. */}
      <DynamicSectionRenderer sections={sections} />

      <ShortcutsBar lang={lang} />

      {!sectionTypes.has('categories_grid') && !sectionTypes.has('categories') && (
        <CategoriesGridSection />
      )}

      {!sectionTypes.has('flash_discounts') && !sectionTypes.has('flash_offers') && (
        <ProductsFeedSection
          endpoint={ENDPOINTS.products.flashDiscounts}
          queryKey="home-flash-discounts"
          defaultTitle={lang === 'ar' ? 'عروض فلاش' : 'Flash Discounts'}
          badgeIcon={<Flame className="size-5 text-rose-500" />}
        />
      )}

      {!sectionTypes.has('products_grid') && !sectionTypes.has('products') && (
        <ProductsFeedSection
          endpoint={ENDPOINTS.products.list}
          queryKey="home-products"
          defaultTitle={lang === 'ar' ? 'أحدث المنتجات' : 'Latest Products'}
        />
      )}

      {!sectionTypes.has('brands_strip') && !sectionTypes.has('brands') && <BrandsStripSection />}
    </div>
  )
}