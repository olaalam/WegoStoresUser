import { useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, Flame, Heart, MessageCircle, PackageSearch, Percent, ReceiptText } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import {
  BrandsStripSection,
  CategoriesGridSection,
  DynamicSectionRenderer,
  ProductsFeedSection,
} from '@/components/dynamic/DynamicSectionRenderer'
import { Skeleton } from '@/components/ui/skeleton'
import { ProductGridSkeleton } from '@/components/ecommerce/StoreKit'
import { useGet, useThemeAndSections } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { parseLocalizedText } from '@/lib/normalizers'
import { useLocaleStore } from '@/stores/useLocaleStore'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

function StorePopups({ popups, lang }) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selectedIndex, setSelectedIndex] = useState(0)

  const uniquePopups = popups.filter(
    (popup, index, items) => items.findIndex((item) => item.id === popup.id) === index,
  )

  useEffect(() => {
    if (uniquePopups.length === 0) return
    setOpen(true)
  }, [uniquePopups.length])

  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    emblaApi.on('select', onSelect)
    onSelect()
    return () => emblaApi.off('select', onSelect)
  }, [emblaApi])

  const closePopup = (isOpen) => {
    setOpen(isOpen)
  }

  const handlePopupAction = (popup) => {
    const type = popup.type || (popup.link ? 'link' : 'without')
    closePopup(false)
    switch (type) {
      case 'product':
        if (popup.product_id) navigate(`/products/${encodeURIComponent(popup.product_id)}`)
        return
      case 'category':
        if (popup.category_id) navigate(`/categories/${encodeURIComponent(popup.category_id)}`)
        return
      case 'discount':
        if (popup.discount_id) navigate(`/discounts/${encodeURIComponent(popup.discount_id)}`)
        return
      case 'without':
        return
      case 'link':
      default: {
        const link = popup.link
        if (!link) return
        if (/^https?:\/\//i.test(link)) {
          window.location.assign(link)
          return
        }
        const destination =
          link.replace(/\/+$/, '') === '/flash-deals'
            ? '/offers'
            : (link.startsWith('/') ? link : `/${link}`)
        navigate(destination)
      }
    }
  }

  if (uniquePopups.length === 0) return null

  return (
    <Dialog open={open} onOpenChange={closePopup}>
      <DialogContent className="max-w-[calc(100%-1rem)] overflow-hidden p-0 sm:max-w-xl">
        <DialogHeader className="sr-only">
          <DialogTitle>{lang === 'ar' ? 'عروض المتجر' : 'Store offers'}</DialogTitle>
          <DialogDescription>
            {lang === 'ar' ? 'استعرض العروض المتاحة' : 'Browse available store offers'}
          </DialogDescription>
        </DialogHeader>
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {uniquePopups.map((popup) => (
              <article key={popup.id} className="min-w-0 shrink-0 basis-full">
                {Array.isArray(popup.image) && popup.image.length > 0 ? (
                  <img
                    src={popup.image[0]}
                    alt=""
                    className="max-h-72 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-40 items-center justify-center bg-gradient-to-br from-primary/15 via-background to-primary/5 sm:h-52">
                    <span className="text-5xl font-black text-primary/20">WegoStores</span>
                  </div>
                )}
                <div className="space-y-4 p-5 sm:p-6">
                  <div className="space-y-2 pe-8">
                    <h2 className="text-xl font-bold">{parseLocalizedText(popup.name, lang)}</h2>
                    {popup.description && (
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {parseLocalizedText(popup.description, lang)}
                      </p>
                    )}
                  </div>
                  {(popup.type === 'product' && popup.product_id) ||
                  (popup.type === 'category' && popup.category_id) ||
                  (popup.type === 'discount' && popup.discount_id) ||
                  ((popup.type === 'link' || !popup.type) && popup.link) ? (
                    <Button type="button" className="w-full" onClick={() => handlePopupAction(popup)}>
                      {lang === 'ar' ? 'عرض العرض' : 'View offer'}
                    </Button>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
        {uniquePopups.length > 1 && (
          <div className="flex items-center justify-between border-t px-4 py-3">
            <Button
              type="button"
              size="icon"
              variant="outline"
              aria-label={lang === 'ar' ? 'العرض السابق' : 'Previous offer'}
              onClick={() => emblaApi?.scrollPrev()}
            >
              <ChevronLeft className="size-4" />
            </Button>
            <div className="flex gap-1.5" aria-label="Popup slides">
              {uniquePopups.map((popup, index) => (
                <button
                  type="button"
                  key={popup.id}
                  aria-label={`Go to offer ${index + 1}`}
                  onClick={() => emblaApi?.scrollTo(index)}
                  className={`size-2 rounded-full transition-all ${selectedIndex === index ? 'w-5 bg-primary' : 'bg-muted-foreground/30'}`}
                />
              ))}
            </div>
            <Button
              type="button"
              size="icon"
              variant="outline"
              aria-label={lang === 'ar' ? 'العرض التالي' : 'Next offer'}
              onClick={() => emblaApi?.scrollNext()}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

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
  const [sectionStates, setSectionStates] = useState({})
  const currentSectionState = sectionStates[lang] ?? {
    page: 1,
    sections: [],
    pagination: null,
  }
  const {
    sections: responseSections,
    pagination,
    isLoading,
    isSectionsError,
    refetchSections,
  } = useThemeAndSections({ page: currentSectionState.page, limit: 10 })
  const { data: popupData } = useGet({
    queryKey: ['active-popups'],
    url: ENDPOINTS.popups,
  })
  const popups = Array.isArray(popupData?.popups) ? popupData.popups : []
  const sectionsById = new Map(
    currentSectionState.sections.map((section, index) => [
      section.id ?? `${section.name || section.type}:${section.order ?? index}`,
      section,
    ]),
  )
  responseSections.forEach((section, index) => {
    const key = section.id ?? `${section.name || section.type}:${section.order ?? index}`
    sectionsById.set(key, section)
  })
  const sections = [...sectionsById.values()]
  const sectionPagination = pagination ?? currentSectionState.pagination

  const loadMoreSections = () => {
    if (isSectionsError) {
      refetchSections()
      return
    }

    setSectionStates((currentStates) => {
      const currentState = currentStates[lang] ?? currentSectionState
      if (!sectionPagination || currentState.page >= sectionPagination.pages) {
        return currentStates
      }

      return {
        ...currentStates,
        [lang]: {
          ...currentState,
          page: currentState.page + 1,
          sections,
          pagination: sectionPagination,
        },
      }
    })
  }

  if (isLoading && sections.length === 0) {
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
    <div className="space-y-12 sm:space-y-16">
      <StorePopups popups={popups} lang={lang} />
      {/* Backend-driven sections (hero, banners...) come first, then the shortcuts. */}
      <DynamicSectionRenderer sections={sections} />
      {isSectionsError && (
        <div className="flex flex-wrap items-center justify-center gap-3" role="alert">
          <p className="text-sm text-destructive">
            {lang === 'ar' ? 'تعذر تحميل أقسام المتجر.' : 'Unable to load store sections.'}
          </p>
          <Button variant="outline" size="sm" onClick={loadMoreSections}>
            {lang === 'ar' ? 'إعادة المحاولة' : 'Retry'}
          </Button>
        </div>
      )}
      {isLoading && sections.length > 0 && (
        <p className="text-center text-sm text-muted-foreground" role="status" aria-live="polite">
          {lang === 'ar' ? 'جارٍ تحميل الأقسام...' : 'Loading more sections...'}
        </p>
      )}
      {!isSectionsError &&
        currentSectionState.page < (sectionPagination?.pages ?? 1) && (
          <div className="flex justify-center">
            <Button variant="outline" onClick={loadMoreSections} disabled={isLoading}>
              {isLoading
                ? lang === 'ar'
                  ? 'جارٍ تحميل الأقسام...'
                  : 'Loading sections...'
                : lang === 'ar'
                  ? 'تحميل المزيد من الأقسام'
                  : 'Load more sections'}
            </Button>
          </div>
        )}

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