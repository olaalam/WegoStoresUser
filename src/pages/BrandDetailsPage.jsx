import { useMemo, useState } from 'react'
import { ArrowLeft, PackageOpen } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ProductCard } from '@/components/ecommerce/ProductCard'
import {
  EmptyState,
  PaginationBar,
  ProductGrid,
  ProductGridSkeleton,
  StaggerItem,
} from '@/components/ecommerce/StoreKit'
import { Button } from '@/components/ui/button'
import { useGet } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { normalizeProductList } from '@/lib/normalizers'

export function BrandDetailsPage() {
  const { slug: brandId } = useParams()
  const [page, setPage] = useState(1)

  const { data: brandsData } = useGet({
    queryKey: ['brands-lookup'],
    url: ENDPOINTS.storefront.brands,
    params: { page: 1, limit: 50 },
  })

  const { data: res, isLoading } = useGet({
    queryKey: ['brand-products', brandId, page],
    url: ENDPOINTS.products.byBrand(brandId),
    params: { page, limit: 12 },
    enabled: Boolean(brandId),
  })

  const products = useMemo(() => normalizeProductList(res), [res])

  const brandInfo = useMemo(() => {
    const fromProduct = products[0]?.brand
    const fromList = (brandsData?.brands || []).find(
      (b) => String(b.id) === String(brandId) || b.name?.toLowerCase() === brandId?.toLowerCase(),
    )
    return {
      name: (typeof fromProduct === 'object' ? fromProduct?.name : fromProduct) || fromList?.name || brandId,
      logo: fromList?.logo || null,
    }
  }, [brandsData, products, brandId])

  return (
    <div className="space-y-8">
      <Button variant="ghost" size="sm" asChild className="-ms-2">
        <Link to="/brands" className="gap-2">
          <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
          All brands
        </Link>
      </Button>

      <section className="flex items-center gap-5 rounded-3xl border bg-muted/40 p-6 sm:p-8">
        {brandInfo.logo && (
          <img src={brandInfo.logo} alt="" className="size-20 shrink-0 rounded-2xl bg-white object-contain p-3 shadow-sm" />
        )}
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight capitalize sm:text-4xl">{brandInfo.name}</h1>
          <p className="text-sm text-muted-foreground" role="status">
            {isLoading ? 'Loading products…' : `${res?.pagination?.total ?? products.length} products`}
          </p>
        </div>
      </section>

      {isLoading ? (
        <ProductGridSkeleton count={4} />
      ) : products.length === 0 ? (
        <EmptyState
          icon={PackageOpen}
          title="No products from this brand yet"
          description="Browse other brands or the full catalog."
          action={<Button asChild variant="outline"><Link to="/categories">Browse all products</Link></Button>}
        />
      ) : (
        <ProductGrid key={page}>
          {products.map((product, i) => (
            <StaggerItem key={product.id} index={i}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </ProductGrid>
      )}

      <PaginationBar pagination={res?.pagination} page={page} onPageChange={setPage} />
    </div>
  )
}