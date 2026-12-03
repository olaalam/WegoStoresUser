import { useMemo, useState } from 'react'
import { RefreshCw, Search, SlidersHorizontal } from 'lucide-react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ProductCard } from '@/components/ecommerce/ProductCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { useGet } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { normalizeCategoryList, normalizeProductList } from '@/lib/normalizers'
import { useCartStore } from '@/stores/useCartStore'

export function CategoriesPage() {
  const { slug: categoryId } = useParams()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [featuredOnly, setFeaturedOnly] = useState(false)

  const activeCategoryId = categoryId ? decodeURIComponent(categoryId) : 'all'
  const showWishlistOnly = searchParams.get('wishlist') === 'true'
  const wishlist = useCartStore((state) => state.wishlist)

  const { data: catResponse } = useGet({
    queryKey: ['categories-all', featuredOnly ? 'featured' : 'all'],
    url: featuredOnly
      ? ENDPOINTS.storefront.featuredCategories
      : ENDPOINTS.storefront.categories,
    params: { page: 1, limit: 50 },
  })

  const categories = useMemo(() => normalizeCategoryList(catResponse), [catResponse])
  const selectedCategory = categories.find((c) => String(c.id) === String(activeCategoryId))

  const {
    data: prodResponse,
    isLoading,
    isError,
    refetch,
  } = useGet({
    queryKey: ['category-products', activeCategoryId, page],
    url: ENDPOINTS.products.list,
    params: {
      page,
      limit: 12,
      ...(activeCategoryId !== 'all' ? { category_id: activeCategoryId } : {}),
    },
  })

  const pagination = prodResponse?.pagination

  const filteredProducts = useMemo(() => {
    const normalized = normalizeProductList(prodResponse)
    const filtered = normalized.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase())
      const matchesWishlist = !showWishlistOnly || wishlist.includes(product.id)
      return matchesSearch && matchesWishlist
    })

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.final_price - b.final_price)
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.final_price - a.final_price)
    }
    return filtered
  }, [prodResponse, searchTerm, showWishlistOnly, wishlist, sortBy])

  const handleCategorySelect = (id) => {
    setPage(1)
    if (id === 'all') {
      navigate('/categories')
      return
    }
    navigate(`/categories/${encodeURIComponent(id)}`)
  }

  return (
    <div className="space-y-8">
      {selectedCategory?.banner && (
        <div className="overflow-hidden rounded-2xl border">
          <img
            src={selectedCategory.banner}
            alt={selectedCategory.name}
            className="h-44 w-full object-cover"
          />
        </div>
      )}

      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight capitalize">
            {showWishlistOnly
              ? 'Wishlist Items'
              : selectedCategory?.name || 'All Categories'}
          </h1>
          <p className="text-sm text-muted-foreground">
            {filteredProducts.length} products available
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-60">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="pl-9"
            />
          </div>

          <div className="flex w-full items-center gap-2 sm:w-48">
            <SlidersHorizontal className="size-4 shrink-0 text-muted-foreground" />
            <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </Select>
          </div>

          {showWishlistOnly && (
            <Button variant="outline" onClick={() => setSearchParams({})}>
              Clear Wishlist Filter
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant={featuredOnly ? 'default' : 'outline'}
          onClick={() => {
            setFeaturedOnly((value) => !value)
            setPage(1)
          }}
        >
          Featured
        </Button>
        <Button
          size="sm"
          variant={activeCategoryId === 'all' ? 'default' : 'outline'}
          onClick={() => {
            setFeaturedOnly(false)
            handleCategorySelect('all')
          }}
        >
          All
        </Button>
        {categories.map((cat) => (
          <Button
            key={cat.id}
            size="sm"
            variant={String(activeCategoryId) === String(cat.id) ? 'default' : 'outline'}
            onClick={() => handleCategorySelect(cat.id)}
            className="capitalize"
          >
            {cat.name}
          </Button>
        ))}
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="space-y-3 rounded-xl border p-4">
              <Skeleton className="aspect-square w-full rounded-lg" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-9 w-full" />
            </div>
          ))}
        </div>
      )}

      {isError && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-16 text-center">
          <p className="font-medium">Unable to load category products right now.</p>
          <Button variant="outline" onClick={() => refetch()} className="gap-2">
            <RefreshCw className="size-4" />
            Retry
          </Button>
        </div>
      )}

      {!isLoading && !isError && filteredProducts.length === 0 && (
        <div className="rounded-xl border border-dashed py-16 text-center text-muted-foreground">
          No products matched your filters.
        </div>
      )}

      {!isLoading && !isError && filteredProducts.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  )
}
