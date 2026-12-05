import { useMemo, useState } from 'react'
import { ArrowRight, Award, Search, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyState, PageHeader, PaginationBar, StaggerItem } from '@/components/ecommerce/StoreKit'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { useGet } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { cn } from '@/lib/utils'

export function BrandsPage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [featuredOnly, setFeaturedOnly] = useState(false)

  const { data, isLoading } = useGet({
    queryKey: ['brands', page, featuredOnly ? 'featured' : 'all'],
    url: featuredOnly ? ENDPOINTS.storefront.featuredBrands : ENDPOINTS.storefront.brands,
    params: { page, limit: 12 },
  })

  const pagination = data?.pagination
  const brands = useMemo(() => {
    const list = data?.brands || []
    const term = search.trim().toLowerCase()
    return term ? list.filter((b) => b.name?.toLowerCase().includes(term)) : list
  }, [data, search])

  return (
    <div className="space-y-8">
      <PageHeader
        title="Brands"
        description="Shop products from our official partner brands."
      >
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search brands on this page"
            aria-label="Search brands"
            className="pl-9"
          />
        </div>
        <Button
          variant={featuredOnly ? 'default' : 'outline'}
          aria-pressed={featuredOnly}
          className="gap-2"
          onClick={() => {
            setFeaturedOnly((v) => !v)
            setPage(1)
          }}
        >
          <Sparkles className="size-4" aria-hidden="true" />
          Featured only
        </Button>
      </PageHeader>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-52 rounded-2xl" />
          ))}
        </div>
      ) : brands.length === 0 ? (
        <EmptyState
          icon={Award}
          title="No brands found"
          description={search ? `Nothing matches “${search}”. Try a different name.` : 'Check back soon for new partner brands.'}
          action={search && <Button variant="outline" onClick={() => setSearch('')}>Clear search</Button>}
        />
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {brands.map((brand, i) => (
            <li key={brand.id}>
              <StaggerItem index={i}>
                <Link
                  to={`/brands/${encodeURIComponent(brand.id)}`}
                  className="group flex h-full flex-col items-center gap-4 rounded-2xl border bg-card p-6 text-center transition-all duration-300 hover:border-primary/40 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-safe:hover:-translate-y-1"
                >
                  <div className="flex h-20 w-full items-center justify-center rounded-xl bg-white p-3">
                    {brand.logo ? (
                      <img
                        src={brand.logo}
                        alt=""
                        loading="lazy"
                        className="max-h-full w-auto object-contain transition-transform duration-500 motion-safe:group-hover:scale-110"
                      />
                    ) : (
                      <span className="text-2xl font-bold text-muted-foreground">
                        {brand.name?.[0] || 'B'}
                      </span>
                    )}
                  </div>
                  <span className="text-base font-semibold">{brand.name}</span>
                  <span
                    className={cn(
                      'mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-primary',
                    )}
                  >
                    Shop products
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </StaggerItem>
            </li>
          ))}
        </ul>
      )}

      <PaginationBar pagination={pagination} page={page} onPageChange={setPage} />
    </div>
  )
}