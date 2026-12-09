import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { RefreshCw, Search, SearchX, SlidersHorizontal, X } from 'lucide-react'
import { ProductCard } from '@/components/ecommerce/ProductCard'
import {
  EmptyState,
  PageHeader,
  ProductGrid,
  ProductGridSkeleton,
  StaggerItem,
} from '@/components/ecommerce/StoreKit'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { useGet } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { publicApi } from '@/lib/axios'
import { normalizeProductList } from '@/lib/normalizers'

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const routeSearchTerm = searchParams.get('search') || ''
  const [searchState, setSearchState] = useState(() => ({
    routeTerm: routeSearchTerm,
    value: routeSearchTerm,
  }))
  const searchTerm =
    searchState.routeTerm === routeSearchTerm ? searchState.value : routeSearchTerm
  const [sortBy, setSortBy] = useState('default')

  const setSearchTerm = (value) => setSearchState({ routeTerm: routeSearchTerm, value })
  const clearSearch = () => {
    setSearchTerm('')
    if (routeSearchTerm) {
      setSearchParams((current) => {
        const next = new URLSearchParams(current)
        next.delete('search')
        return next
      }, { replace: true })
    }
  }

  const { data: prodResponse, isLoading, isError, refetch } = useGet({
    queryKey: ['public-products'],
    url: ENDPOINTS.products.publicList,
    client: publicApi,
  })

  const products = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    const filtered = normalizeProductList(prodResponse).filter((p) =>
      p.name.toLowerCase().includes(term),
    )
    if (sortBy === 'price-asc') return [...filtered].sort((a, b) => a.final_price - b.final_price)
    if (sortBy === 'price-desc') return [...filtered].sort((a, b) => b.final_price - a.final_price)
    return filtered
  }, [prodResponse, searchTerm, sortBy])

  const hasFilters = Boolean(searchTerm)

  return (
    <div className="black-template-products-page space-y-6">
      <PageHeader title="All Products" className="black-template-catalog-heading">
        <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
          {isLoading ? 'Loading products…' : `${products.length} products`}
        </p>
      </PageHeader>

      {/* toolbar */}
      <div className="black-template-products-toolbar sticky top-0 z-20 -mx-4 space-y-3 border-b bg-background/90 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/70 sm:mx-0 sm:rounded-2xl sm:border sm:px-4">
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
              placeholder="Search products"
              aria-label="Search products"
              className="pl-9"
            />
          </div>
          <div className="flex items-center gap-2 sm:w-56">
            <SlidersHorizontal className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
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

        {hasFilters && (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-muted-foreground">Filters:</span>
            <Button
              size="sm"
              variant="secondary"
              className="h-7 gap-1 rounded-full"
              onClick={clearSearch}
            >
              "{searchTerm}" <X className="size-3" aria-label="Clear search" />
            </Button>
          </div>
        )}
      </div>

      {isLoading && <ProductGridSkeleton count={12} />}

      {isError && (
        <EmptyState
          icon={RefreshCw}
          title="Couldn't load products"
          description="Check your connection and try again."
          action={
            <Button variant="outline" onClick={() => refetch()} className="gap-2">
              <RefreshCw className="size-4" /> Try again
            </Button>
          }
        />
      )}

      {!isLoading && !isError && products.length === 0 && (
        <EmptyState
          icon={SearchX}
          title="No products found"
          description="Try a different search term."
          action={
            hasFilters && (
              <Button variant="outline"               onClick={clearSearch}>
                Clear search
              </Button>
            )
          }
        />
      )}

      {!isLoading && !isError && products.length > 0 && (
        <ProductGrid key={sortBy}>
          {products.map((product, i) => (
            <StaggerItem key={product.id} index={i}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </ProductGrid>
      )}

    </div>
  )
}
