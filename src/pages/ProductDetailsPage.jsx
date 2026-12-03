import { useMemo, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Minus,
  Plus,
  ShoppingCart,
  Star,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ProductCard } from '@/components/ecommerce/ProductCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useCart, useGet, useMutation } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { formatPrice } from '@/lib/formatters'
import { normalizeProduct } from '@/lib/normalizers'
import { useAuthStore } from '@/stores/useAuthStore'

function UpsalingProductCard({ recommendation }) {
  const { data } = useGet({
    queryKey: ['upsaling-product', recommendation.id],
    url: ENDPOINTS.products.detail(recommendation.id),
  })
  const product = normalizeProduct(data?.product ?? data)

  if (!product) return null
  return <ProductCard product={{ ...product, name: recommendation.name || product.name }} />
}

function ProductDetailsContent({ id }) {
  const [quantity, setQuantity] = useState(1)
  const [selectedReviewRate, setSelectedReviewRate] = useState(0)
  const [selectedAttrValues, setSelectedAttrValues] = useState({})
  const [activeVariant, setActiveVariant] = useState(null)
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const { addItem, isMutating } = useCart()
  const token = useAuthStore((state) => state.token)

  const { data: detailData, isLoading, isError } = useGet({
    queryKey: ['product', id],
    url: ENDPOINTS.products.detail(id),
    enabled: Boolean(id),
  })

  const product = useMemo(
    () => normalizeProduct(detailData?.product ?? detailData),
    [detailData],
  )

  const { data: upsalingData } = useGet({
    queryKey: ['upsaling-products', id],
    url: ENDPOINTS.products.upsaling(id),
    enabled: Boolean(id),
  })

  const recommendedProducts = Array.isArray(upsalingData?.recomm_products_ids)
    ? upsalingData.recomm_products_ids
    : []

  const variantImage = activeVariant?.image
  const productImages = product?.images
  const productMainImage = product?.image

  const gallery = useMemo(() => {
    const base = productImages?.length
      ? productImages
      : [productMainImage].filter(Boolean)
    if (variantImage && !base.includes(variantImage)) {
      return [variantImage, ...base]
    }
    return base
  }, [productImages, productMainImage, variantImage])

  const variantMutation = useMutation({
    url: ENDPOINTS.products.variant,
    method: 'post',
    showErrorToast: false,
    onSuccess: (data) => {
      setActiveVariant(data?.variant ?? null)
    },
    onError: () => {
      setActiveVariant(null)
    },
  })

  const reviewMutation = useMutation({
    url: ENDPOINTS.products.review,
    method: 'post',
    invalidateKeys: [
      ['product', id],
      ['category-products'],
      ['brand-products'],
      ['orders'],
    ],
    successMessage: 'Review submitted successfully',
  })

  const attributes = product?.attributes || []
  const selectedValueIds = Object.values(selectedAttrValues).filter(Boolean)

  const handleSelectAttributeValue = (attrId, valueId) => {
    const next = { ...selectedAttrValues, [attrId]: valueId }
    setSelectedAttrValues(next)

    const nextIds = Object.values(next).filter(Boolean)
    if (product?.id && nextIds.length > 0 && nextIds.length === attributes.length) {
      variantMutation.mutate({
        product_id: product.id,
        value_ids: nextIds,
      })
    }
  }

  if (isLoading) {
    return (
      <div className="grid gap-8 md:grid-cols-2">
        <Skeleton className="aspect-square w-full rounded-2xl" />
        <div className="space-y-4">
          <Skeleton className="h-6 w-28" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-28 w-full" />
        </div>
      </div>
    )
  }

  if (isError || !product) {
    return (
      <div className="space-y-4 py-16 text-center">
        <p className="text-lg font-medium">Product not found.</p>
        <Button asChild variant="outline">
          <Link to="/">Back to Store</Link>
        </Button>
      </div>
    )
  }

  const displayPrice = activeVariant?.price ?? product.price
  const displayTax = activeVariant?.tax ?? product.tax
  const displayDiscount = activeVariant?.discount ?? product.discount
  const displayFinalPrice = activeVariant?.final_price ?? product.final_price
  const displayBeforeDiscount = Number(displayPrice) + Number(displayTax)
  const variantStockVisible =
    activeVariant && Object.prototype.hasOwnProperty.call(activeVariant, 'quantity')
  const displayStock = variantStockVisible
    ? Number(activeVariant.quantity ?? 0)
    : product.stockVisible
      ? Number(product.stock ?? 0)
      : null

  const selectedValuesMeta = attributes.flatMap((attr) =>
    (attr.values || []).filter((val) => val.id === selectedAttrValues[attr.id]),
  )

  const handleAdd = () => {
    addItem({
      product: {
        ...product,
        image: activeVariant?.image || product.image,
        price: displayPrice,
        tax: displayTax,
        discount: displayDiscount,
        final_price: displayFinalPrice,
      },
      valueIds: selectedValueIds,
      valuesMeta: selectedValuesMeta,
      quantity,
    })
  }

  const mustChooseVariant = attributes.length > 0 && selectedValueIds.length < attributes.length

  return (
    <div className="space-y-12">
      <Button variant="ghost" size="sm" asChild>
        <Link to="/categories" className="gap-2">
          <ArrowLeft className="size-4" />
          Back to catalog
        </Link>
      </Button>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="relative overflow-hidden rounded-2xl border bg-white">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {gallery.map((src, idx) => (
                <div
                  key={src + idx}
                  className="flex aspect-square min-w-0 flex-[0_0_100%] items-center justify-center p-10"
                >
                  <img
                    src={src}
                    alt={`${product.name} view ${idx + 1}`}
                    className="max-h-96 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {gallery.length > 1 && (
            <div className="absolute right-4 bottom-4 flex gap-2">
              <Button
                size="icon"
                variant="secondary"
                className="size-8 rounded-full"
                onClick={() => emblaApi?.scrollPrev()}
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                size="icon"
                variant="secondary"
                className="size-8 rounded-full"
                onClick={() => emblaApi?.scrollNext()}
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {product.category && (
              <Badge variant="secondary" className="capitalize">
                {product.category}
              </Badge>
            )}
            {product.brand && <Badge variant="outline">{product.brand}</Badge>}
            {displayDiscount > 0 && (
              <Badge variant="destructive">Save {formatPrice(displayDiscount)}</Badge>
            )}
          </div>

          <h1 className="text-3xl font-bold tracking-tight">{product.name}</h1>

          {product.rate != null && Number(product.rate) > 0 && (
            <div className="flex items-center gap-2 text-sm">
              <div className="flex items-center gap-1 font-semibold">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                {Number(product.rate).toFixed(1)}
              </div>
              <span className="text-muted-foreground">Customer rating</span>
            </div>
          )}

          <div className="space-y-1">
            <div className="flex items-baseline gap-3">
              <p className="text-2xl font-bold">{formatPrice(displayFinalPrice)}</p>
              {displayDiscount > 0 && displayBeforeDiscount > displayFinalPrice && (
                <p className="text-base text-muted-foreground line-through">
                  {formatPrice(displayBeforeDiscount)}
                </p>
              )}
              {variantMutation.isPending && (
                <Loader2 className="size-4 animate-spin text-muted-foreground" />
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              Base: {formatPrice(displayPrice)} • Tax: {formatPrice(displayTax)} • Discount:{' '}
              {formatPrice(displayDiscount)}
            </p>
          </div>

          {displayStock === null ? (
            <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="size-4" />
              <span>Available</span>
            </div>
          ) : (
            <div
              className={`flex items-center gap-2 text-sm ${
                displayStock > 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-destructive'
              }`}
            >
              <CheckCircle2 className="size-4" />
              <span>
                {displayStock > 0 ? `In Stock (${displayStock} available)` : 'Out of Stock'}
              </span>
            </div>
          )}

          {attributes.length > 0 && (
            <div className="space-y-4">
              {attributes.map((attr) => (
                <div key={attr.id} className="space-y-2">
                  <p className="text-sm font-medium">{attr.name}</p>
                  <div className="flex flex-wrap gap-2">
                    {(attr.values || []).map((val) => {
                      const isSelected = selectedAttrValues[attr.id] === val.id
                      return (
                        <Button
                          key={val.id}
                          type="button"
                          size="sm"
                          variant={isSelected ? 'default' : 'outline'}
                          onClick={() => handleSelectAttributeValue(attr.id, val.id)}
                        >
                          {val.name}
                        </Button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          <Separator />

          <Tabs defaultValue="pricing">
            <TabsList>
              <TabsTrigger value="pricing">Price Breakdown</TabsTrigger>
              <TabsTrigger value="description">Details</TabsTrigger>
              <TabsTrigger value="shipping">Shipping</TabsTrigger>
            </TabsList>
            <TabsContent value="pricing" className="space-y-1.5 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Price</span>
                <span>{formatPrice(displayPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>{formatPrice(displayTax)}</span>
              </div>
              <div className="flex justify-between">
                <span>Discount</span>
                <span>-{formatPrice(displayDiscount)}</span>
              </div>
              <div className="flex justify-between font-semibold text-foreground">
                <span>Final Price</span>
                <span>{formatPrice(displayFinalPrice)}</span>
              </div>
            </TabsContent>
            <TabsContent value="description" className="text-sm leading-relaxed text-muted-foreground">
              {product.description || 'Server-validated product with dynamic attribute variants.'}
            </TabsContent>
            <TabsContent value="shipping" className="text-sm text-muted-foreground">
              Shipping fees are calculated dynamically based on your city & zone at checkout.
            </TabsContent>
          </Tabs>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="flex items-center rounded-lg border">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus className="size-4" />
              </Button>
              <span className="w-10 text-center font-medium">{quantity}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() =>
                  setQuantity((q) =>
                    displayStock === null ? q + 1 : Math.min(displayStock || 99, q + 1),
                  )
                }
                aria-label="Increase quantity"
              >
                <Plus className="size-4" />
              </Button>
            </div>

            {token && product.can_review && (
              <div className="space-y-3 rounded-xl border p-4">
                <p className="text-sm font-semibold">Rate this product</p>
                <div className="flex items-center gap-1" aria-label="Product rating">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      disabled={reviewMutation.isPending}
                      onClick={() => setSelectedReviewRate(value)}
                      className="rounded-sm p-1 disabled:cursor-not-allowed"
                      aria-label={`Rate ${value} out of 5`}
                    >
                      <Star
                        className={`size-6 ${
                          value <= selectedReviewRate
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-muted-foreground'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <Button
                  disabled={selectedReviewRate === 0 || reviewMutation.isPending}
                  onClick={() =>
                    reviewMutation.mutate({
                      product_id: product.id,
                      rate: selectedReviewRate,
                    })
                  }
                >
                  {reviewMutation.isPending ? 'Submitting...' : 'Submit review'}
                </Button>
              </div>
            )}

            <Button
              size="lg"
              onClick={handleAdd}
              disabled={
                isMutating ||
                (displayStock !== null && displayStock <= 0) ||
                mustChooseVariant
              }
              className="flex-1 gap-2"
            >
              <ShoppingCart className="size-4" />
              {mustChooseVariant ? 'Select Options Above' : 'Add to Cart'}
            </Button>
          </div>
        </div>
      </div>

      {recommendedProducts.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">You May Also Like</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recommendedProducts.map((item) => (
              <UpsalingProductCard key={item.id} recommendation={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export function ProductDetailsPage() {
  const { id } = useParams()
  return <ProductDetailsContent key={id} id={id} />
}
