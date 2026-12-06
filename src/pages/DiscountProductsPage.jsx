import { useMemo, useState } from 'react'
import { Tag } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { ProductCard } from '@/components/ecommerce/ProductCard'
import {
  EmptyState,
  PageHeader,
  PaginationBar,
  ProductGrid,
  ProductGridSkeleton,
  StaggerItem,
} from '@/components/ecommerce/StoreKit'
import { useGet } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { normalizeProductList } from '@/lib/normalizers'

export function DiscountProductsPage() {
  const { discountId } = useParams()
  const [page, setPage] = useState(1)
  const query = useGet({
    queryKey: ['discount-products', discountId, page],
    url: ENDPOINTS.products.discount(discountId),
    params: { page, limit: 12 },
    enabled: Boolean(discountId),
  })
  const products = useMemo(() => normalizeProductList(query.data), [query.data])

  return (
    <div className="space-y-8">
      <PageHeader
        title="Discounted products"
        description="Products included in this discount."
      />
      {query.isLoading ? (
        <ProductGridSkeleton count={8} />
      ) : query.isError ? (
        <EmptyState
          icon={Tag}
          title="Couldn't load this discount"
          description="The discount may be unavailable. Please try again later."
        />
      ) : products.length === 0 ? (
        <EmptyState
          icon={Tag}
          title="No products in this discount"
          description="There are currently no available products for this offer."
        />
      ) : (
        <>
          <ProductGrid key={page}>
            {products.map((product, index) => (
              <StaggerItem key={product.id} index={index}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </ProductGrid>
          <PaginationBar
            pagination={query.data?.pagination}
            page={page}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  )
}
