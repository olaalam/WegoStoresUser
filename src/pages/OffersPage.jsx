import { useMemo, useState } from 'react'
import { Flame, Percent, Search, Tag } from 'lucide-react'
import { ProductCard } from '@/components/ecommerce/ProductCard'
import {
  EmptyState,
  PaginationBar,
  ProductGrid,
  ProductGridSkeleton,
  StaggerItem,
} from '@/components/ecommerce/StoreKit'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { useGet } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { normalizeProductList } from '@/lib/normalizers'

function OfferList({ query, products, page, setPage, emptyText }) {
  if (query.isLoading) return <ProductGridSkeleton count={4} />
  if (products.length === 0) {
    return <EmptyState icon={Tag} title={emptyText} description="New deals appear here as soon as they go live." />
  }
  return (
    <div className="space-y-6">
      <ProductGrid key={page}>
        {products.map((product, i) => (
          <StaggerItem key={product.id} index={i}>
            <ProductCard product={product} />
          </StaggerItem>
        ))}
      </ProductGrid>
      <PaginationBar pagination={query.data?.pagination} page={page} onPageChange={setPage} />
    </div>
  )
}

export function OffersPage() {
  const [flashPage, setFlashPage] = useState(1)
  const [discountPage, setDiscountPage] = useState(1)
  const [flashSearch, setFlashSearch] = useState('')

  const flashQuery = useGet({
    queryKey: ['offers-flash-discounts', flashPage, flashSearch],
    url: ENDPOINTS.products.flashDiscounts,
    params: {
      page: flashPage,
      limit: 12,
      search: flashSearch.trim() || undefined,
    },
  })
  const discountQuery = useGet({
    queryKey: ['offers-discounts', discountPage],
    url: ENDPOINTS.products.discounts,
    params: { page: discountPage, limit: 12 },
  })

  const flashProducts = useMemo(() => normalizeProductList(flashQuery.data), [flashQuery.data])
  const discountProducts = useMemo(() => normalizeProductList(discountQuery.data), [discountQuery.data])

  return (
    <div className="space-y-8">
      <section className="black-template-offers-hero relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-950 via-red-900 to-amber-800 p-8 text-white sm:p-12">
        <Flame
          className="absolute -right-6 -bottom-8 size-48 text-white/10 motion-safe:animate-pulse"
          aria-hidden="true"
        />
        <div className="relative max-w-2xl space-y-3">
          <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            Offers and discounts
          </h1>
          <p className="text-base text-white/85">
            Flash deals and regular discounts, with the final price already including tax.
          </p>
        </div>
      </section>

      <Tabs defaultValue="flash">
        <TabsList>
          <TabsTrigger value="flash" className="gap-1.5">
            <Flame className="size-4 text-rose-500" aria-hidden="true" />
            Flash deals
          </TabsTrigger>
          <TabsTrigger value="regular" className="gap-1.5">
            <Percent className="size-4" aria-hidden="true" />
            All discounts
          </TabsTrigger>
        </TabsList>

        <TabsContent value="flash" className="pt-5">
          <div className="relative mb-5 max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={flashSearch}
              onChange={(event) => {
                setFlashSearch(event.target.value)
                setFlashPage(1)
              }}
              placeholder="Search flash deals"
              aria-label="Search flash deals"
              className="pl-9"
            />
          </div>
          <OfferList
            query={flashQuery}
            products={flashProducts}
            page={flashPage}
            setPage={setFlashPage}
            emptyText="No flash deals right now"
          />
        </TabsContent>
        <TabsContent value="regular" className="pt-5">
          <OfferList
            query={discountQuery}
            products={discountProducts}
            page={discountPage}
            setPage={setDiscountPage}
            emptyText="No discounted products right now"
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}