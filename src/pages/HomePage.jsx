import { Flame } from 'lucide-react'
import {
  BrandsStripSection,
  CategoriesGridSection,
  DynamicSectionRenderer,
  ProductsFeedSection,
} from '@/components/dynamic/DynamicSectionRenderer'
import { Skeleton } from '@/components/ui/skeleton'
import { useThemeAndSections } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { useLocaleStore } from '@/stores/useLocaleStore'

export function HomePage() {
  const lang = useLocaleStore((state) => state.lang)
  const { theme, sections, isLoading } = useThemeAndSections({
    page: 1,
    limit: 10,
  })

  if (isLoading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-72 w-full rounded-2xl" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-72 rounded-xl" />
          ))}
        </div>
      </div>
    )
  }

  const themeName = theme?.name || 'default'

  const sectionTypes = new Set(
    sections.map((s) => (s.type || s.name || '').toLowerCase()),
  )

  return (
    <div data-theme-name={themeName} className="space-y-12">
      <DynamicSectionRenderer sections={sections} />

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

      {!sectionTypes.has('brands_strip') && !sectionTypes.has('brands') && (
        <BrandsStripSection />
      )}
    </div>
  )
}
