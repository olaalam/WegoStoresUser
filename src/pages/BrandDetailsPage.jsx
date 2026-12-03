import { useMemo, useState } from 'react'
import { ArrowLeft, ShieldCheck, Truck } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ProductCard } from '@/components/ecommerce/ProductCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useGet } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { FALLBACK_BRANDS_RESPONSE, FALLBACK_PRODUCTS_RESPONSE } from '@/lib/fallbackData'
import { normalizeProductList } from '@/lib/normalizers'

export function BrandDetailsPage() {
  const { slug: brandId } = useParams()
  const [page, setPage] = useState(1)

  const { data: brandsData } = useGet({
    queryKey: ['brands-lookup'],
    url: ENDPOINTS.storefront.brands,
    params: { page: 1, limit: 50 },
    fallbackData: FALLBACK_BRANDS_RESPONSE,
  })

  const { data: brandProductsRes, isLoading } = useGet({
    queryKey: ['brand-products', brandId, page],
    url: ENDPOINTS.products.byBrand(brandId),
    params: { page, limit: 12 },
    fallbackData: FALLBACK_PRODUCTS_RESPONSE,
    enabled: Boolean(brandId),
  })

  const products = useMemo(
    () => normalizeProductList(brandProductsRes),
    [brandProductsRes],
  )
  const pagination = brandProductsRes?.pagination

  const brandInfo = useMemo(() => {
    const fromProduct = products[0]?.brand
    const fromList = (brandsData?.brands || []).find(
      (b) => String(b.id) === String(brandId) || b.name?.toLowerCase() === brandId?.toLowerCase(),
    )
    return {
      name:
        (typeof fromProduct === 'object' ? fromProduct?.name : fromProduct) ||
        fromList?.name ||
        brandId,
      logo: fromList?.logo || null,
    }
  }, [brandsData, products, brandId])

  return (
    <div className="space-y-8">
      <Button variant="ghost" size="sm" asChild>
        <Link to="/brands" className="gap-2">
          <ArrowLeft className="size-4" />
          All Brands
        </Link>
      </Button>

      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border bg-muted/40 p-8 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          {brandInfo.logo && (
            <img
              src={brandInfo.logo}
              alt={brandInfo.name}
              className="size-16 rounded-xl bg-white object-contain p-2"
            />
          )}
          <div>
            <Badge variant="secondary">Brand Storefront</Badge>
            <h1 className="mt-1 text-3xl font-bold capitalize">{brandInfo.name}</h1>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          <Badge variant="outline" className="gap-1">
            <ShieldCheck className="size-3.5" /> Official Warranty Info
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Truck className="size-3.5" /> Dynamic Shipping Status
          </Badge>
        </div>
      </section>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-72 rounded-xl" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-xl border border-dashed py-16 text-center text-muted-foreground">
          No published products found for this brand.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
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
