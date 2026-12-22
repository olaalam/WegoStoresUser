import { useMemo, useState } from 'react'
import { RefreshCw, Search, SearchX, SlidersHorizontal, X } from 'lucide-react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ProductCard } from '@/components/ecommerce/ProductCard'
import {
  EmptyState,
  PaginationBar,
  ProductGrid,
  ProductGridSkeleton,
  StaggerItem,
} from '@/components/ecommerce/StoreKit'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { useGet, useSiteConfig } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { formatPrice } from '@/lib/formatters'
import { normalizeCategoryList, normalizeProductList } from '@/lib/normalizers'
import { useCartStore } from '@/stores/useCartStore'
import { useLocaleStore } from '@/stores/useLocaleStore'

export function CategoriesPage() {
  const { slug: categoryId } = useParams()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [categorySearch, setCategorySearch] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [featuredOnly, setFeaturedOnly] = useState(false)
  const [maxPrice, setMaxPrice] = useState(null)

  const lang = useLocaleStore((state) => state.lang)
  const isAr = lang === 'ar'
  const { data: siteConfig } = useSiteConfig()
  const activeCategoryId = categoryId ? decodeURIComponent(categoryId) : 'all'
  const showWishlistOnly = searchParams.get('wishlist') === 'true'
  const wishlist = useCartStore((state) => state.wishlist)

  const { data: catResponse, isLoading: categoriesLoading } = useGet({
    queryKey: ['categories-all', featuredOnly ? 'featured' : 'all', categorySearch],
    url: featuredOnly ? ENDPOINTS.storefront.featuredCategories : ENDPOINTS.storefront.categories,
    params: {
      page: 1,
      limit: 50,
      search: categorySearch.trim() || undefined,
    },
  })

  const categories = useMemo(() => normalizeCategoryList(catResponse), [catResponse])
  const selectedCategory = categories.find(
    (c) =>
      String(c.id) === String(activeCategoryId) ||
      String(c.slug || '').toLowerCase() === String(activeCategoryId).toLowerCase(),
  )
  const resolvedCategoryId =
    selectedCategory?.id ??
    (activeCategoryId !== 'all' && !categoriesLoading ? activeCategoryId : null)

  const { data: prodResponse, isLoading, isError, refetch } = useGet({
    queryKey: ['category-products', activeCategoryId, page, searchTerm],
    url: ENDPOINTS.products.list,
    enabled: activeCategoryId === 'all' || Boolean(resolvedCategoryId),
    params: {
      page,
      limit: 12,
      search: searchTerm.trim() || undefined,
      ...(activeCategoryId !== 'all' && resolvedCategoryId ? { category_id: resolvedCategoryId } : {}),
    },
  })

  const pagination = prodResponse?.pagination

  const listedProducts = useMemo(
    () => normalizeProductList(prodResponse),
    [prodResponse],
  )
  const priceMaximum = Math.max(
    0,
    ...listedProducts.map((product) => Number(product.final_price)).filter(Number.isFinite),
  )

  const products = useMemo(() => {
    const filtered = listedProducts.filter(
      (p) =>
        (!showWishlistOnly || wishlist.includes(p.id)) &&
        (maxPrice === null || p.final_price <= maxPrice),
    )
    if (sortBy === 'price-asc') return [...filtered].sort((a, b) => a.final_price - b.final_price)
    if (sortBy === 'price-desc') return [...filtered].sort((a, b) => b.final_price - a.final_price)
    return filtered
  }, [listedProducts, showWishlistOnly, wishlist, maxPrice, sortBy])

  const goToCategory = (id) => {
    setPage(1)
    setFeaturedOnly(false)
    navigate(id === 'all' ? '/categories' : `/categories/${encodeURIComponent(id)}`)
  }

  const hasFilters =
    Boolean(searchTerm) || showWishlistOnly || featuredOnly || maxPrice !== null
  const selectedMaxPrice = maxPrice ?? priceMaximum
  const priceProgress = priceMaximum > 0 ? (selectedMaxPrice / priceMaximum) * 100 : 0
  const clearFilters = () => {
    setSearchTerm('')
    setSortBy('default')
    setFeaturedOnly(false)
    setMaxPrice(null)
    setPage(1)
    if (activeCategoryId !== 'all') navigate('/categories')
    if (showWishlistOnly) setSearchParams({})
  }
  const title = showWishlistOnly
    ? isAr
      ? 'المفضلة'
      : 'Wishlist'
    : selectedCategory?.name || (isAr ? 'كل المنتجات' : 'All products')
  const bannerImage = selectedCategory?.banner || selectedCategory?.cover_image
  const showBanner = Boolean(bannerImage && !showWishlistOnly)

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="black-template-products-page black-template-catalog"
    >
      {showBanner ? (
        <section dir={isAr ? 'rtl' : 'ltr'} className="black-template-category-banner group relative overflow-hidden rounded-2xl border border-border/60 bg-muted shadow-sm sm:rounded-3xl">
          {/* Aspect ratio scales with the screen: taller on phones, a wide strip on desktop,
              capped so it never pushes the products too far down */}
          <div className="relative aspect-[16/10] max-h-[360px] min-h-[180px] w-full sm:aspect-[21/9] lg:aspect-[16/5]">
            {/* Blurred copy fills the frame so edges never look empty while the real image loads */}
            <img
              src={bannerImage}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
            />
            <img
              src={bannerImage}
              alt={selectedCategory?.name || title}
              loading="eager"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
            />
            {/* Bottom + side shade keeps the title readable on any photo */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-zinc-950/20 to-transparent" />
            <div
              className={`pointer-events-none absolute inset-0 ${
                isAr
                  ? 'bg-gradient-to-l from-zinc-950/50 via-transparent to-transparent'
                  : 'bg-gradient-to-r from-zinc-950/50 via-transparent to-transparent'
              }`}
            />
            <div className="absolute inset-0 z-10 flex flex-col justify-between p-4 sm:p-6 lg:p-8">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex w-fit items-center rounded-full border border-white/20 bg-white/15 px-3 py-1 text-[11px] font-medium tracking-wide text-white backdrop-blur-md">
                  {isAr ? 'تشكيلة القسم' : 'Category Collection'}
                </span>
                <span
                  className="rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-sm"
                  role="status"
                  aria-live="polite"
                >
                  {isLoading
                    ? isAr
                      ? 'جاري التحميل…'
                      : 'Loading…'
                    : isAr
                      ? `${products.length} منتج`
                      : `${products.length} products`}
                </span>
              </div>

              <div className="max-w-xl space-y-1.5 text-white drop-shadow-sm">
                <h1 className="text-2xl font-bold tracking-tight capitalize sm:text-4xl lg:text-5xl">
                  {title}
                </h1>
                <p className="line-clamp-1 text-xs text-white/80 sm:text-sm">
                  {isAr
                    ? 'اكتشفي أحدث المنتجات المختارة بعناية في هذا القسم'
                    : 'Explore curated essentials and top picks in this category'}
                </p>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="category-page-intro">
          <div className="category-page-intro-copy">
            <p className="category-page-eyebrow">
              {isAr ? 'تسوق حسب المجموعة' : 'SHOP THE COLLECTION'}
            </p>
            <h1 className="capitalize">{title}</h1>
            <p className="category-page-description">
              {showWishlistOnly
                ? isAr
                  ? 'منتجاتك المحفوظة في مكان واحد.'
                  : 'Your saved items, gathered in one place.'
                : activeCategoryId !== 'all'
                  ? isAr
                    ? 'اكتشف المنتجات المختارة بعناية لهذا القسم.'
                    : 'Explore products selected for this collection.'
                  : isAr
                    ? 'اكتشف مجموعتنا الكاملة واعثر على ما يناسبك.'
                    : 'Explore the collection and find something you will love.'}
            </p>
          </div>
          <div
            className="category-page-count"
            role="status"
            aria-live="polite"
          >
            <strong>{isLoading ? '—' : products.length}</strong>
            <span>
              {isLoading
                ? isAr
                  ? 'جارٍ التحميل'
                  : 'Loading'
                : isAr
                  ? 'منتج'
                  : 'Products'}
            </span>
          </div>
        </section>
      )}

      <aside
        dir={isAr ? 'rtl' : 'ltr'}
        className="black-template-catalog-sidebar"
        aria-label={isAr ? 'تصفية المنتجات' : 'Product filters'}
      >
        <div className="black-template-filter-heading">
          <h2>{isAr ? 'التصفية' : 'Filters'}</h2>
          <Button type="button" size="sm" variant="ghost" onClick={clearFilters}>
            {isAr ? 'مسح الكل' : 'Clear all'}
          </Button>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold">{isAr ? 'التصنيفات' : 'Categories'}</h3>
            <Button
              type="button"
              size="sm"
              variant={featuredOnly ? 'default' : 'outline'}
              aria-pressed={featuredOnly}
              onClick={() => {
                setFeaturedOnly((value) => !value)
                setPage(1)
              }}
            >
              {isAr ? 'المميزة' : 'Featured'}
            </Button>
          </div>
          <div className="relative mt-3">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={categorySearch}
              onChange={(event) => setCategorySearch(event.target.value)}
              placeholder={isAr ? 'ابحث عن تصنيف' : 'Search categories'}
              aria-label={isAr ? 'البحث عن التصنيفات' : 'Search categories'}
              className="pl-9"
            />
          </div>
          <nav className="black-template-category-nav" aria-label={isAr ? 'التصنيفات' : 'Categories'}>
            <Button
              type="button"
              variant="ghost"
              aria-pressed={activeCategoryId === 'all'}
              onClick={() => goToCategory('all')}
            >
              {isAr ? 'كل المنتجات' : 'All products'}
            </Button>
            {categories.map((cat) => {
              const active = String(activeCategoryId) === String(cat.id)
              return (
                <Button
                  type="button"
                  key={cat.id}
                  variant="ghost"
                  aria-pressed={active}
                  className="capitalize"
                  onClick={() => goToCategory(cat.id)}
                >
                  {cat.name}
                </Button>
              )
            })}
          </nav>
        </div>

        <fieldset className="black-template-price-filter blue-template-price-filter new-template-price-filter">
          <legend>{isAr ? 'السعر' : 'Price'}</legend>
          <div className="blue-template-price-value new-template-price-value">
            <label htmlFor="category-max-price" className="text-sm text-muted-foreground">
              {isAr ? 'حتى' : 'Up to'}
            </label>
            <output htmlFor="category-max-price">
              {formatPrice(selectedMaxPrice, siteConfig.currency)}
            </output>
          </div>
          <input
            id="category-max-price"
            type="range"
            className="blue-template-price-range new-template-price-range"
            min="0"
            max={Math.max(1, priceMaximum)}
            step={Math.max(1, Math.ceil(priceMaximum / 100))}
            value={selectedMaxPrice}
            disabled={priceMaximum <= 0}
            style={{ '--range-progress': `${priceProgress}%` }}
            onChange={(event) => {
              setMaxPrice(Number(event.target.value))
              setPage(1)
            }}
          />
          <div className="blue-template-price-bounds new-template-price-bounds flex justify-between text-xs text-muted-foreground">
            <span>{formatPrice(0, siteConfig.currency)}</span>
            <span>{formatPrice(priceMaximum, siteConfig.currency)}</span>
          </div>
        </fieldset>
      </aside>

      <section
        dir={isAr ? 'rtl' : 'ltr'}
        className="black-template-catalog-results"
        aria-label={isAr ? 'المنتجات' : 'Products'}
      >
        <div className="black-template-products-toolbar sticky top-24 z-20 mb-6 flex flex-col gap-3 rounded-2xl border bg-background/90 p-3 backdrop-blur sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchTerm}
              onChange={(event) => {
                setSearchTerm(event.target.value)
                setPage(1)
              }}
              placeholder={isAr ? 'ابحث عن المنتجات في هذه الصفحة' : 'Search products on this page'}
              aria-label={isAr ? 'ابحث عن المنتجات' : 'Search products'}
              className="pl-9"
            />
          </div>
          <div className="flex items-center gap-2 sm:w-56">
            <SlidersHorizontal className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <Select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              aria-label={isAr ? 'ترتيب المنتجات' : 'Sort products'}
            >
              <option value="default">{isAr ? 'الأكثر تميزًا' : 'Featured'}</option>
              <option value="price-asc">{isAr ? 'السعر: من الأقل للأعلى' : 'Price: low to high'}</option>
              <option value="price-desc">{isAr ? 'السعر: من الأعلى للأقل' : 'Price: high to low'}</option>
            </Select>
          </div>
        </div>

        {hasFilters && (
          <div className="mb-5 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-muted-foreground">{isAr ? 'الفلاتر:' : 'Filters:'}</span>
            {searchTerm && (
              <Button
                type="button"
                size="sm"
                variant="secondary"
                className="h-7 gap-1 rounded-full"
                onClick={() => setSearchTerm('')}
              >
                “{searchTerm}” <X className="size-3" aria-label={isAr ? 'مسح البحث' : 'Clear search'} />
              </Button>
            )}
            {showWishlistOnly && (
              <Button
                type="button"
                size="sm"
                variant="secondary"
                className="h-7 gap-1 rounded-full"
                onClick={() => setSearchParams({})}
              >
                {isAr ? 'المفضلة فقط' : 'Wishlist only'} <X className="size-3" aria-hidden="true" />
              </Button>
            )}
            {maxPrice !== null && (
              <Button
                type="button"
                size="sm"
                variant="secondary"
                className="h-7 gap-1 rounded-full"
                onClick={() => setMaxPrice(null)}
              >
                {isAr ? 'السعر' : 'Price'} <X className="size-3" aria-hidden="true" />
              </Button>
            )}
          </div>
        )}

        {isLoading && <ProductGridSkeleton count={8} />}

        {isError && (
          <EmptyState
            icon={RefreshCw}
            title={isAr ? 'تعذر تحميل المنتجات' : 'We couldn’t load these products'}
            description={isAr ? 'تحقق من الاتصال وحاول مرة أخرى.' : 'Check your connection and try again.'}
            action={
              <Button variant="outline" onClick={() => refetch()} className="gap-2">
                <RefreshCw className="size-4" />
                {isAr ? 'إعادة المحاولة' : 'Try again'}
              </Button>
            }
          />
        )}

        {!isLoading && !isError && products.length === 0 && (
          <EmptyState
            icon={SearchX}
            title={isAr ? 'لا توجد منتجات مطابقة للفلاتر' : 'No products match your filters'}
            description={isAr ? 'جرّب بحثًا آخر أو امسح الفلاتر لعرض جميع المنتجات.' : 'Try a different search or clear the filters to see everything.'}
            action={
              hasFilters && (
                <Button type="button" variant="outline" onClick={clearFilters}>
                  {isAr ? 'مسح الفلاتر' : 'Clear filters'}
                </Button>
              )
            }
          />
        )}

        {!isLoading && !isError && products.length > 0 && (
          <ProductGrid key={`${activeCategoryId}-${page}-${sortBy}`} className="storefront-stagger">
            {products.map((product, index) => (
              <StaggerItem key={product.id} index={index}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </ProductGrid>
        )}

        <PaginationBar pagination={pagination} page={page} onPageChange={setPage} />
      </section>
    </div>
  )
}