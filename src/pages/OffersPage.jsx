import { useMemo, useState } from 'react'
import { Flame, Percent } from 'lucide-react'
import { ProductCard } from '@/components/ecommerce/ProductCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useGet } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { FALLBACK_PRODUCTS_RESPONSE } from '@/lib/fallbackData'
import { normalizeProductList } from '@/lib/normalizers'

export function OffersPage() {
  const [flashPage, setFlashPage] = useState(1)
  const [discountPage, setDiscountPage] = useState(1)

  const { data: flashData, isLoading: flashLoading } = useGet({
    queryKey: ['offers-flash-discounts', flashPage],
    url: ENDPOINTS.products.flashDiscounts,
    params: { page: flashPage, limit: 12 },
    fallbackData: FALLBACK_PRODUCTS_RESPONSE,
  })

  const { data: discountData, isLoading: discountLoading } = useGet({
    queryKey: ['offers-discounts', discountPage],
    url: ENDPOINTS.products.discounts,
    params: { page: discountPage, limit: 12 },
    fallbackData: FALLBACK_PRODUCTS_RESPONSE,
  })

  const flashProducts = useMemo(() => normalizeProductList(flashData), [flashData])
  const discountProducts = useMemo(() => normalizeProductList(discountData), [discountData])

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-gradient-to-r from-rose-950 via-red-900 to-amber-900 p-8 text-white sm:p-12">
        <div className="max-w-2xl space-y-3">
          <Badge variant="secondary" className="gap-1.5">
            <Flame className="size-3.5 text-rose-600" />
            Flash Discounts & Active Deals
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Live Offers & Discounts
          </h1>
          <p className="text-sm text-white/85 sm:text-base">
            All prices, taxes, and active flash/regular discounts are calculated in real time by the backend.
          </p>
        </div>
      </section>

      <Tabs defaultValue="flash">
        <TabsList>
          <TabsTrigger value="flash" className="gap-1.5">
            <Flame className="size-4 text-rose-500" />
            Flash Discounts ({flashProducts.length})
          </TabsTrigger>
          <TabsTrigger value="regular" className="gap-1.5">
            <Percent className="size-4" />
            All Discounted Products ({discountProducts.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="flash" className="space-y-6 pt-4">
          {flashLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-72 rounded-xl" />
              ))}
            </div>
          ) : flashProducts.length === 0 ? (
            <div className="rounded-xl border border-dashed py-16 text-center text-muted-foreground">
              No active flash discounts right now.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {flashProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {flashData?.pagination?.totalPages > 1 && (
            <div className="flex justify-center gap-3">
              <Button
                variant="outline"
                size="sm"
                disabled={flashPage <= 1}
                onClick={() => setFlashPage((p) => p - 1)}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={flashPage >= flashData.pagination.totalPages}
                onClick={() => setFlashPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="regular" className="space-y-6 pt-4">
          {discountLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-72 rounded-xl" />
              ))}
            </div>
          ) : discountProducts.length === 0 ? (
            <div className="rounded-xl border border-dashed py-16 text-center text-muted-foreground">
              No discounted products available right now.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {discountProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {discountData?.pagination?.totalPages > 1 && (
            <div className="flex justify-center gap-3">
              <Button
                variant="outline"
                size="sm"
                disabled={discountPage <= 1}
                onClick={() => setDiscountPage((p) => p - 1)}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={discountPage >= discountData.pagination.totalPages}
                onClick={() => setDiscountPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
