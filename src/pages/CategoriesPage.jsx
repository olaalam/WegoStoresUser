import { useMemo, useState } from 'react'
import { RefreshCw, Search, SearchX, SlidersHorizontal, X } from 'lucide-react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ProductCard } from '@/components/ecommerce/ProductCard'
import {
  EmptyState,
  PageHeader,
  PaginationBar,
  ProductGrid,
  ProductGridSkeleton,
  StaggerItem,
} from '@/components/ecommerce/StoreKit'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { useGet } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { normalizeCategoryList, normalizeProductList } from '@/lib/normalizers'
import { useCartStore } from '@/stores/useCartStore'
import { useLocaleStore } from '@/stores/useLocaleStore'

export function CategoriesPage() {
  const { slug: categoryId } = useParams()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [featuredOnly, setFeaturedOnly] = useState(false)

  const lang = useLocaleStore((state) => state.lang)
  const isAr = lang === 'ar'
  const activeCategoryId = categoryId ? decodeURIComponent(categoryId) : 'all'
  const showWishlistOnly = searchParams.get('wishlist') === 'true'
  const wishlist = useCartStore((state) => state.wishlist)

  const { data: catResponse, isLoading: categoriesLoading } = useGet({
    queryKey: ['categories-all', featuredOnly ? 'featured' : 'all'],
    url: featuredOnly ? ENDPOINTS.storefront.featuredCategories : ENDPOINTS.storefront.categories,
    params: { page: 1, limit: 50 },
  })

  const categories = useMemo(() => normalizeCategoryList(catResponse), [catResponse])
  const selectedCategory = categories.find(
    (c) =>
      String(c.id) === String(activeCategoryId) ||
      String(c.slug || '').toLowerCase() === String(activeCategoryId).toLowerCase(),
  )
  const resolvedCategoryId =
    selectedCategory?.id ??
    (activeCategoryId !== 'all' && !categoriesLoading && categories.length === 0
      ? activeCategoryId
      : null)

  const { data: prodResponse, isLoading, isError, refetch } = useGet({
    queryKey: ['category-products', activeCategoryId, page],
    url: ENDPOINTS.products.list,
    enabled: activeCategoryId === 'all' || Boolean(resolvedCategoryId),
    params: {
      page,
      limit: 12,
      ...(activeCategoryId !== 'all' && resolvedCategoryId ? { category_id: resolvedCategoryId } : {}),
    },
  })

  const pagination = prodResponse?.pagination

  const products = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    const filtered = normalizeProductList(prodResponse).filter(
      (p) =>
        p.name.toLowerCase().includes(term) && (!showWishlistOnly || wishlist.includes(p.id)),
    )
    if (sortBy === 'price-asc') return [...filtered].sort((a, b) => a.final_price - b.final_price)
    if (sortBy === 'price-desc') return [...filtered].sort((a, b) => b.final_price - a.final_price)
    return filtered
  }, [prodResponse, searchTerm, showWishlistOnly, wishlist, sortBy])

  const goToCategory = (id) => {
    setPage(1)
    navigate(id === 'all' ? '/categories' : `/categories/${encodeURIComponent(id)}`)
  }

  const hasFilters = Boolean(searchTerm) || showWishlistOnly
  const title = showWishlistOnly
    ? isAr
      ? 'المفضلة'
      : 'Wishlist'
    : selectedCategory?.name || (isAr ? 'كل المنتجات' : 'All products')
  const bannerImage = selectedCategory?.banner || selectedCategory?.cover_image
  const showBanner = Boolean(bannerImage && !showWishlistOnly)

  return (
    <div className="space-y-6">
      {showBanner ? (
        <section className="group relative overflow-hidden rounded-2xl border border-border/60 bg-muted shadow-sm sm:rounded-3xl">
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
        <PageHeader title={title} description={undefined} className="capitalize">
          <p className="text-sm text-muted-foreground normal-case" role="status" aria-live="polite">
            {isLoading ? 'Loading products…' : `${products.length} products`}
          </p>
        </PageHeader>
      )}

      {/* Sticky toolbar keeps search, sort and categories within reach while scrolling */}
      <div className="sticky top-0 z-20 -mx-4 space-y-3 border-b bg-background/90 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/70 sm:mx-0 sm:rounded-2xl sm:border sm:px-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products on this page"
              aria-label="Search products"
              className="pl-9"
            />
          </div>
          <div className="flex items-center gap-2 sm:w-56">
            <SlidersHorizontal
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </Select>
          </div>
        </div>

        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Categories">
          <Button
            size="sm"
            variant={featuredOnly ? 'default' : 'outline'}
            aria-pressed={featuredOnly}
            className="shrink-0 rounded-full"
            onClick={() => {
              setFeaturedOnly((v) => !v)
              setPage(1)
            }}
          >
            Featured
          </Button>
          <Button
            size="sm"
            variant={activeCategoryId === 'all' ? 'default' : 'outline'}
            aria-pressed={activeCategoryId === 'all'}
            className="shrink-0 rounded-full"
            onClick={() => {
              setFeaturedOnly(false)
              goToCategory('all')
            }}
          >
            All
          </Button>
          {categories.map((cat) => {
            const active = String(activeCategoryId) === String(cat.id)
            return (
              <Button
                key={cat.id}
                size="sm"
                variant={active ? 'default' : 'outline'}
                aria-pressed={active}
                className="shrink-0 rounded-full capitalize"
                onClick={() => goToCategory(cat.id)}
              >
                {cat.name}
              </Button>
            )
          })}
        </div>

        {hasFilters && (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-muted-foreground">Filters:</span>
            {searchTerm && (
              <Button
                size="sm"
                variant="secondary"
                className="h-7 gap-1 rounded-full"
                onClick={() => setSearchTerm('')}
              >
                “{searchTerm}” <X className="size-3" aria-label="Clear search" />
              </Button>
            )}
            {showWishlistOnly && (
              <Button
                size="sm"
                variant="secondary"
                className="h-7 gap-1 rounded-full"
                onClick={() => setSearchParams({})}
              >
                Wishlist only <X className="size-3" aria-label="Show all products" />
              </Button>
            )}
          </div>
        )}
      </div>

      {isLoading && <ProductGridSkeleton count={8} />}

      {isError && (
        <EmptyState
          icon={RefreshCw}
          title="We couldn’t load these products"
          description="Check your connection and try again."
          action={
            <Button variant="outline" onClick={() => refetch()} className="gap-2">
              <RefreshCw className="size-4" />
              Try again
            </Button>
          }
        />
      )}

      {!isLoading && !isError && products.length === 0 && (
        <EmptyState
          icon={SearchX}
          title="No products match your filters"
          description="Try a shorter search, or clear the filters to see everything."
          action={
            hasFilters && (
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm('')
                  setSearchParams({})
                }}
              >
                Clear filters
              </Button>
            )
          }
        />
      )}

      {!isLoading && !isError && products.length > 0 && (
        <ProductGrid key={`${activeCategoryId}-${page}-${sortBy}`}>
          {products.map((product, i) => (
            <StaggerItem key={product.id} index={i}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </ProductGrid>
      )}

      <PaginationBar pagination={pagination} page={page} onPageChange={setPage} />
    </div>
  )
}