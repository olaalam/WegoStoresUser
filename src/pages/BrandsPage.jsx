import { useMemo, useState } from 'react'
import { ArrowRight, Award, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { useGet } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'

export function BrandsPage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [featuredOnly, setFeaturedOnly] = useState(false)

  const { data, isLoading } = useGet({
    queryKey: ['brands', page, featuredOnly ? 'featured' : 'all'],
    url: featuredOnly
      ? ENDPOINTS.storefront.featuredBrands
      : ENDPOINTS.storefront.brands,
    params: { page, limit: 12 },
  })

  const pagination = data?.pagination
  const brands = useMemo(() => {
    const list = data?.brands || []
    if (!search.trim()) return list
    return list.filter((brand) =>
      brand.name.toLowerCase().includes(search.trim().toLowerCase()),
    )
  }, [data, search])

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1">
          <Badge variant="secondary" className="gap-1">
            <Award className="size-3.5" />
            Official Partner Brands
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight">Brands</h1>
          <p className="text-sm text-muted-foreground">
            Loaded dynamically from GET /api/user/brands
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search brands..."
            className="pl-9"
          />
        </div>
        <Button
          variant={featuredOnly ? 'default' : 'outline'}
          size="sm"
          onClick={() => {
            setFeaturedOnly((value) => !value)
            setPage(1)
          }}
        >
          {featuredOnly ? 'Showing Featured' : 'Featured Brands'}
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-44 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {brands.map((brand) => (
            <Card key={brand.id} className="flex flex-col justify-between">
              <CardHeader className="items-center text-center">
                {brand.logo ? (
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="mb-2 h-16 w-auto object-contain"
                  />
                ) : (
                  <div className="mb-2 flex size-16 items-center justify-center rounded-full bg-muted text-xl font-bold">
                    {brand.name?.[0] || 'B'}
                  </div>
                )}
                <CardTitle className="text-lg">{brand.name}</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-xs text-muted-foreground">
                Browse published products for {brand.name}
              </CardContent>
              <CardFooter className="justify-center border-t pt-4">
                <Button size="sm" variant="outline" asChild className="w-full">
                  <Link to={`/brands/${encodeURIComponent(brand.id)}`} className="gap-1.5">
                    View Brand Products <ArrowRight className="size-3.5" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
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
