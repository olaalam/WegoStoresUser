import { useMemo } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flame,
  Headphones,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProductCard } from '@/components/ecommerce/ProductCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useGet } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import {
  normalizeCategoryList,
  normalizeProductList,
  parseLocalizedText,
} from '@/lib/normalizers'
import { Reveal } from '@/components/ui/reveal'
import { useLocaleStore } from '@/stores/useLocaleStore'

const FEATURE_ICONS = {
  truck: Truck,
  shield: ShieldCheck,
  rotate: RotateCcw,
  headphones: Headphones,
}

function HeroSliderSection({ data }) {
  const lang = useLocaleStore((state) => state.lang)
  const slides = Array.isArray(data) ? data : data?.slides || []
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })

  if (slides.length === 0) return null

  return (
    <section className="black-template-hero storefront-reveal relative overflow-hidden rounded-3xl border border-white/10 shadow-xl shadow-slate-950/10">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, idx) => {
            const title = parseLocalizedText(slide.title, lang)
            const subtitle = parseLocalizedText(slide.subtitle, lang)
            const ctaText = parseLocalizedText(
              slide.cta_text || slide.cta_button || slide.button || slide.ctaLabel,
              lang,
            )
            const ctaLink = slide.cta_link || slide.ctaHref || '/offers'
            const secondaryText = parseLocalizedText(slide.secondaryLabel, lang)
            const secondaryLink = slide.secondaryHref || '/categories'

            return (
              <div key={slide.id ?? title ?? idx} className="min-w-0 flex-[0_0_100%]">
                <div className="black-template-hero-slide relative flex min-h-[25rem] flex-col justify-between gap-8 overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-primary/80 p-7 text-white sm:min-h-[29rem] sm:p-12 lg:p-16">
                  {slide.image && (
                    <>
                      <img
                        src={slide.image}
                        alt={title || 'Banner'}
                        className="black-template-hero-image pointer-events-none absolute inset-0 h-full w-full object-cover"
                      />
                      <div className="black-template-hero-overlay pointer-events-none absolute inset-0 bg-slate-950/20 bg-gradient-to-r from-slate-950/85 via-slate-950/65 to-slate-950/35 rtl:bg-gradient-to-l" />
                    </>
                  )}
                  <div className="black-template-hero-copy relative z-10 max-w-2xl space-y-5">
                    {slide.badge && (
                      <Badge variant="secondary" className="gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-white backdrop-blur-md">
                        <Sparkles className="size-3.5" />
                        {slide.badge}
                      </Badge>
                    )}
                    {title && (
                      <h1 className="max-w-xl text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                        {title}
                      </h1>
                    )}
                    {subtitle && (
                      <p className="max-w-lg text-base leading-7 text-white/80 sm:text-lg">
                        {subtitle}
                      </p>
                    )}
                  </div>

                  <div className="relative z-10 flex flex-wrap gap-3">
                    {ctaText && (
                      <Button variant="secondary" size="lg" asChild className="black-template-hero-cta rounded-full px-6 shadow-lg shadow-black/15 transition-transform hover:-translate-y-0.5">
                        <Link to={ctaLink} className="gap-2">
                          {ctaText}
                          <ArrowRight className="size-4" />
                        </Link>
                      </Button>
                    )}
                    {secondaryText && (
                      <Button
                        variant="outline"
                        size="lg"
                        asChild
                        className="black-template-hero-secondary rounded-full border-white/35 bg-white/5 px-6 text-white backdrop-blur-sm hover:bg-white/15 hover:text-white"
                      >
                        <Link to={secondaryLink}>{secondaryText}</Link>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {slides.length > 1 && (
        <div className="absolute right-4 bottom-4 z-10 flex items-center gap-2">
          <Button
            size="icon"
            variant="secondary"
            className="size-8 rounded-full"
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Previous slide"
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="size-8 rounded-full"
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Next slide"
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      )}
    </section>
  )
}

function FeaturesBarSection({ data }) {
  const items = Array.isArray(data) ? data : data?.items || []
  if (items.length === 0) return null

  return (
    <Reveal className="storefront-stagger grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, idx) => {
        const Icon = FEATURE_ICONS[item.icon] || ShieldCheck
        return (
          <Card key={item.title ?? idx} className="rounded-2xl border-border/70 bg-card/80 shadow-sm">
            <CardContent className="flex items-start gap-3 p-5">
              <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
                <Icon className="size-5" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </Reveal>
  )
}

export function CategoriesGridSection({ title, limit = 8 }) {
  const lang = useLocaleStore((state) => state.lang)
  const { data, isLoading } = useGet({
    queryKey: ['categories', 'home', lang, limit],
    url: ENDPOINTS.storefront.categories,
    params: { page: 1, limit },
  })

  const categories = Array.isArray(data?.categories) ? data.categories : []

  return (
    <section className="black-template-home-categories space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight">
          {title || (lang === 'ar' ? 'تسوق حسب القسم' : 'Shop by Category')}
        </h2>
        <Link
          to="/categories"
          className="text-sm font-medium text-primary hover:underline"
        >
          {lang === 'ar' ? 'عرض الكل' : 'All Categories'} →
        </Link>
      </div>

      {isLoading ? (
        <div className="black-template-category-grid grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Skeleton key={idx} className="h-44 w-full rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="black-template-category-grid grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category, index) => {
            const imageSrc = category.cover_image || category.banner
            const name = parseLocalizedText(category.name, lang)

            return (
              <Link
                key={category.id}
                to={`/categories/${encodeURIComponent(category.id)}`}
                className="black-template-category group overflow-hidden rounded-2xl border bg-card transition-all duration-200 hover:border-primary/40 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
                  {imageSrc ? (
                    <img
                      src={imageSrc}
                      alt={name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-muted-foreground">
                      {String(category.order_number ?? index + 1).padStart(2, '0')}
                    </div>
                  )}
                </div>
                <div className="black-template-category-copy p-3">
                  <p className="truncate text-sm font-semibold">{name}</p>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </section>
  )
}

export function ProductsFeedSection({ data, endpoint, queryKey, defaultTitle, badgeIcon }) {
  const lang = useLocaleStore((state) => state.lang)
  const meta = Array.isArray(data) ? data[0] : data
  const { data: prodResponse, isLoading } = useGet({
    queryKey: [queryKey],
    url: endpoint,
    params: { page: 1, limit: 8 },
  })

  const products = useMemo(
    () => normalizeProductList(prodResponse, lang),
    [prodResponse, lang],
  )

  if (!isLoading && products.length === 0) return null

  return (
    <Reveal className="black-template-product-feed space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div className="flex items-center gap-2">
          {badgeIcon}
          <h2 className="storefront-section-heading text-xl font-bold tracking-tight sm:text-2xl">
            {meta?.title || defaultTitle}
          </h2>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link
            to={endpoint === ENDPOINTS.products.list ? '/categories' : '/offers'}
            className="gap-1"
          >
            {lang === 'ar' ? 'عرض الكل' : 'View All'} <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="storefront-stagger grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-72 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="storefront-stagger grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </Reveal>
  )
}

export function BrandsStripSection({ data }) {
  const lang = useLocaleStore((state) => state.lang)
  const meta = Array.isArray(data) ? data[0] : data
  const { data: brandsResponse } = useGet({
    queryKey: ['home-brands'],
    url: ENDPOINTS.storefront.brands,
    params: { page: 1, limit: 8 },
  })

  const brands = brandsResponse?.brands || []
  if (brands.length === 0) return null

  return (
    <Reveal className="black-template-brand-strip space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="storefront-section-heading text-xl font-bold tracking-tight sm:text-2xl">
            {meta?.title || (lang === 'ar' ? 'الماركات المميزة' : 'Featured Brands')}
          </h2>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/brands" className="gap-1">
            {lang === 'ar' ? 'كل الماركات' : 'All Brands'} <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>

      <div className="black-template-brand-list storefront-stagger grid grid-cols-2 gap-4 sm:grid-cols-4">
        {brands.map((brand) => (
          <Link key={brand.id} to={`/brands/${encodeURIComponent(brand.id)}`}>
            <Card className="brand-tile h-full rounded-2xl bg-gradient-to-br from-card to-muted/70">
              <CardContent className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
                <span className="text-lg font-bold">{parseLocalizedText(brand.name, lang)}</span>
                <span className="text-xs font-medium text-primary">
                  {lang === 'ar' ? 'تصفح المنتجات ←' : 'Explore products →'}
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </Reveal>
  )
}

export function DynamicSectionRenderer({ sections = [] }) {
  const lang = useLocaleStore((state) => state.lang)
  const activeSections = useMemo(
    () =>
      [...sections]
        .filter((section) => section && section.status !== false)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
    [sections],
  )

  return (
    <div className="space-y-14">
      {activeSections.map((section, idx) => {
        const key = (section.type || section.name || '').toLowerCase()
        let content = null

        if (key === 'banner' || key === 'hero_banner' || key === 'hero_slider' || key === 'hero') {
          content = <HeroSliderSection data={section.data} />
        } else if (key === 'features_bar') {
          content = <FeaturesBarSection data={section.data} />
        } else if (key === 'categories_grid' || key === 'categories') {
          content = <CategoriesGridSection data={section.data} />
        } else if (key === 'flash_discounts' || key === 'flash_offers') {
          content = (
            <ProductsFeedSection
              data={section.data}
              endpoint={ENDPOINTS.products.flashDiscounts}
              queryKey="home-flash-discounts"
              defaultTitle={lang === 'ar' ? 'عروض فلاش' : 'Flash Discounts'}
              badgeIcon={<Flame className="size-5 text-rose-500" />}
            />
          )
        } else if (key === 'discounts') {
          content = (
            <ProductsFeedSection
              data={section.data}
              endpoint={ENDPOINTS.products.discounts}
              queryKey="home-discounts"
              defaultTitle={lang === 'ar' ? 'أحدث الخصومات' : 'Active Discounts'}
            />
          )
        } else if (key === 'products_grid' || key === 'products') {
          content = (
            <ProductsFeedSection
              data={section.data}
              endpoint={ENDPOINTS.products.list}
              queryKey="home-products"
              defaultTitle={lang === 'ar' ? 'أحدث المنتجات' : 'Latest Products'}
            />
          )
        } else if (key === 'best_seller' || key === 'best_sellers') {
          content = (
            <ProductsFeedSection
              data={section.data}
              endpoint={ENDPOINTS.products.bestSeller}
              queryKey="home-best-sellers"
              defaultTitle={lang === 'ar' ? 'الأكثر مبيعاً' : 'Best Sellers'}
            />
          )
        } else if (key === 'featured_products' || key === 'product_featured') {
          content = (
            <ProductsFeedSection
              data={section.data}
              endpoint={ENDPOINTS.products.featured}
              queryKey="home-featured-products"
              defaultTitle={lang === 'ar' ? 'المنتجات المميزة' : 'Featured Products'}
            />
          )
        } else if (key === 'brands_strip' || key === 'brands') {
          content = <BrandsStripSection data={section.data} />
        } else if (Array.isArray(section.data) && section.data.length > 0) {
          content = <HeroSliderSection data={section.data} />
        }

        if (!content) return null

        const sectionTheme =
          typeof section.theme_name === 'string' && section.theme_name.trim()
            ? section.theme_name.trim().toLowerCase()
            : 'default'

        return (
          <div key={section.id ?? idx} data-section-theme={sectionTheme}>
            {content}
          </div>
        )
      })}
    </div>
  )
}
