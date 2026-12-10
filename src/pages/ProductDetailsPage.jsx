import { useMemo, useState } from 'react'
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Lock,
  Minus,
  PackageX,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  TriangleAlert,
  Zap,
} from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ProductCard } from '@/components/ecommerce/ProductCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Textarea } from '@/components/ui/textarea'
import { useCart, useGet, useMutation, useSiteConfig } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { formatPrice } from '@/lib/formatters'
import { normalizeProduct } from '@/lib/normalizers'
import { resolveTieredTotalBasePrice } from '@/lib/pricing'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/stores/useAuthStore'

const LOW_STOCK_LIMIT = 5

/* ─── Related products ───────────────────────────────────────────── */
function UpsalingProductCard({ recommendation }) {
  const { data } = useGet({
    queryKey: ['upsaling-product', recommendation.id],
    url: ENDPOINTS.products.detail(recommendation.id),
  })
  const product = normalizeProduct(data?.product ?? data)
  if (!product) return null
  return <ProductCard product={{ ...product, name: recommendation.name || product.name }} />
}

/* ─── Stars ──────────────────────────────────────────────────────── */
function Stars({ value, className = 'size-4' }) {
  return (
    <span className="flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={cn(
            className,
            s <= Math.round(value) ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/30',
          )}
        />
      ))}
    </span>
  )
}

function StarPicker({ value, onChange, disabled }) {
  const [hovered, setHovered] = useState(0)
  return (
    <div className="flex items-center gap-0.5" role="radiogroup" aria-label="Your rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} out of 5`}
          disabled={disabled}
          onClick={() => onChange(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          className="rounded p-0.5 transition-transform hover:scale-125 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed"
        >
          <Star
            className={cn(
              'size-8 transition-colors',
              (hovered || value) >= star ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/40',
            )}
          />
        </button>
      ))}
    </div>
  )
}

function ReviewCard({ review }) {
  const stars = Number(review.rate ?? review.rating ?? 0)
  const name = review.customer_name ?? review.name ?? 'Customer'
  const date = review.created_at
    ? new Date(review.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
    : null
  return (
    <article className="black-template-review-card space-y-2 rounded-2xl border bg-card p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
            {name.charAt(0).toUpperCase()}
          </span>
          <div>
            <p className="text-sm leading-tight font-semibold">{name}</p>
            {date && <p className="text-xs text-muted-foreground">{date}</p>}
          </div>
        </div>
        <div aria-label={`Rated ${stars} out of 5`}>
          <Stars value={stars} className="size-3.5" />
        </div>
      </div>
      {review.comment && <p className="text-sm leading-relaxed text-muted-foreground">{review.comment}</p>}
    </article>
  )
}

/* Average + 5-to-1 star distribution calculated from the loaded reviews */
function RatingSummary({ average, reviews }) {
  const counts = [5, 4, 3, 2, 1].map((n) => ({
    n,
    count: reviews.filter((r) => Math.round(Number(r.rate ?? r.rating ?? 0)) === n).length,
  }))
  return (
    <div className="flex flex-col gap-5 rounded-2xl border bg-muted/30 p-5">
      <div className="text-center">
        <p className="text-5xl font-extrabold tabular-nums">{average.toFixed(1)}</p>
        <div className="mt-1 flex justify-center"><Stars value={average} /></div>
        <p className="mt-1 text-xs text-muted-foreground">{reviews.length} reviews</p>
      </div>
      <ul className="flex-1 space-y-1.5">
        {counts.map(({ n, count }) => (
          <li key={n} className="flex items-center gap-2 text-xs">
            <span className="w-8 tabular-nums">{n} ★</span>
            <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
              <span
                className="block h-full rounded-full bg-amber-400 transition-all duration-700"
                style={{ width: reviews.length ? `${(count / reviews.length) * 100}%` : 0 }}
              />
            </span>
            <span className="w-6 text-end text-muted-foreground tabular-nums">{count}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ProductDetailsSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-2" aria-busy="true">
      <div className="space-y-3">
        <Skeleton className="aspect-square w-full rounded-3xl" />
        <div className="flex gap-2">{[...Array(4)].map((_, i) => <Skeleton key={i} className="size-16 rounded-xl" />)}</div>
      </div>
      <div className="space-y-4 py-2">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-6 w-28" />
        <Skeleton className="h-10 w-40" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  )
}

/* ─── Page body ──────────────────────────────────────────────────── */
function ProductDetailsContent({ id }) {
  const { data: siteConfig } = useSiteConfig()
  const currency = siteConfig.currency
  const navigate = useNavigate()
  const [descOpen, setDescOpen] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [reviewRate, setReviewRate] = useState(0)
  const [reviewComment, setReviewComment] = useState('')
  const [selectedAttrValues, setSelectedAttrValues] = useState({})
  const [activeVariant, setActiveVariant] = useState(null)
  const [previewImage, setPreviewImage] = useState(null) // image of the last tapped option
  const [activeImage, setActiveImage] = useState(null)
  const { addItem, isMutating } = useCart()
  const token = useAuthStore((state) => state.token)

  const { data: detailData, isLoading, isError } = useGet({
    queryKey: ['product', id],
    url: ENDPOINTS.products.detail(id),
    enabled: Boolean(id),
  })
  const product = useMemo(() => normalizeProduct(detailData?.product ?? detailData), [detailData])

  const { data: upsalingData } = useGet({
    queryKey: ['upsaling-products', id],
    url: ENDPOINTS.products.upsaling(id),
    enabled: Boolean(id),
  })
  const recommendedProducts = Array.isArray(upsalingData?.recomm_products_ids) ? upsalingData.recomm_products_ids : []

  /* Gallery = product images, with the variant / tapped-option image placed first */
  const gallery = useMemo(() => {
    if (!product) return []
    const base = product.images?.length ? product.images : [product.image].filter(Boolean)
    const extras = [activeVariant?.image, previewImage].filter((src) => src && !base.includes(src))
    return [...new Set([...extras, ...base])]
  }, [product, activeVariant, previewImage])

  const currentImage = gallery.includes(activeImage) ? activeImage : gallery[0]
  const currentIndex = Math.max(0, gallery.indexOf(currentImage))
  const goTo = (i) => setActiveImage(gallery[(i + gallery.length) % gallery.length])

  const variantMutation = useMutation({
    url: ENDPOINTS.products.variant,
    method: 'post',
    showErrorToast: false,
    onSuccess: (data) => {
      const variant = data?.variant ?? null
      setActiveVariant(variant)
      if (variant?.image) setActiveImage(variant.image)
    },
    onError: () => setActiveVariant(null),
  })

  const reviewMutation = useMutation({
    url: ENDPOINTS.products.review,
    method: 'post',
    invalidateKeys: [['product', id]],
    successMessage: 'Thanks, your review was submitted',
    onSuccess: () => {
      setReviewRate(0)
      setReviewComment('')
    },
  })

  const attributes = product?.attributes || []
  const selectedValueIds = Object.values(selectedAttrValues).filter(Boolean)
  const mustChooseVariant = attributes.length > 0 && selectedValueIds.length < attributes.length

  const displayPrice = activeVariant?.price ?? product?.price ?? 0
  const displayTax = activeVariant?.tax ?? product?.tax ?? 0
  const displayDiscount = activeVariant?.discount ?? product?.discount ?? 0
  const displayFinalPrice = activeVariant?.final_price ?? product?.final_price ?? 0
  const displayPriceTiers = activeVariant?.price_tiers ?? product?.price_tiers ?? []
  const tieredBasePrice = resolveTieredTotalBasePrice(
    displayPrice,
    quantity,
    displayPriceTiers,
  )
  const beforeDiscount = Number(displayPrice) + Number(displayTax)
  const hasDiscount = Number(displayDiscount) > 0 && beforeDiscount > Number(displayFinalPrice)
  const percentOff = hasDiscount ? Math.round((Number(displayDiscount) / beforeDiscount) * 100) : 0

  const variantHasStock = activeVariant && Object.prototype.hasOwnProperty.call(activeVariant, 'quantity')
  const displayStock = variantHasStock
    ? Number(activeVariant.quantity ?? 0)
    : product?.stockVisible
      ? Number(product.stock ?? 0)
      : null
  const isOutOfStock = displayStock !== null && displayStock <= 0
  const isLowStock = displayStock !== null && displayStock > 0 && displayStock <= LOW_STOCK_LIMIT

  const reviews = useMemo(() => {
    const raw = product?.reviews ?? detailData?.reviews ?? detailData?.product?.reviews ?? []
    return Array.isArray(raw) ? raw : []
  }, [product, detailData])
  const averageRating = Number(product?.rate) || (reviews.length ? reviews.reduce((s, r) => s + Number(r.rate ?? r.rating ?? 0), 0) / reviews.length : 0)

  const handleSelectValue = (attr, val) => {
    const next = { ...selectedAttrValues, [attr.id]: val.id }
    setSelectedAttrValues(next)
    setQuantity(1)
    // Show the tapped option's own image straight away (if the backend provides one)
    if (val.image) {
      setPreviewImage(val.image)
      setActiveImage(val.image)
    }
    const ids = Object.values(next).filter(Boolean)
    if (product?.id && ids.length === attributes.length) {
      variantMutation.mutate({ product_id: product.id, value_ids: ids })
    }
  }

  const buildCartPayload = () => ({
    product: {
      ...product,
      image: activeVariant?.image || previewImage || product.image,
      price: displayPrice,
      tax: displayTax,
      discount: displayDiscount,
      final_price: displayFinalPrice,
    },
    valueIds: selectedValueIds,
    valuesMeta: attributes.flatMap((a) => (a.values || []).filter((v) => v.id === selectedAttrValues[a.id])),
    quantity,
  })

  const handleAddToCart = () => addItem(buildCartPayload())
  const handleBuyNow = async () => {
    await addItem(buildCartPayload())
    navigate('/checkout')
  }

  if (isLoading) return <ProductDetailsSkeleton />

  if (isError || !product) {
    return (
      <div className="flex flex-col items-center gap-4 py-24 text-center">
        <PackageX className="size-10 text-muted-foreground" aria-hidden="true" />
        <p className="text-lg font-semibold">We couldn’t find this product</p>
        <p className="text-sm text-muted-foreground">It may have been removed or the link is incorrect.</p>
        <Button asChild variant="outline"><Link to="/categories">Browse all products</Link></Button>
      </div>
    )
  }

  const brandName = typeof product.brand === 'object' ? product.brand?.name : product.brand
  const actionDisabled = isMutating || isOutOfStock || mustChooseVariant
  const actionHint = isOutOfStock ? 'Out of stock' : mustChooseVariant ? 'Select options' : null

  return (
    <div className="black-template-product-page space-y-14 pb-24 lg:pb-0">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Home</Link>
        <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
        <Link to="/categories" className="hover:text-foreground">Shop</Link>
        {product.category && (
          <>
            <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
            <span className="capitalize">{product.category}</span>
          </>
        )}
        <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
        <span className="line-clamp-1 max-w-48 text-foreground" aria-current="page">{product.name}</span>
      </nav>

      <div className="black-template-product-layout grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
        {/* ── Gallery ── */}
        <div className="black-template-product-gallery space-y-3 lg:sticky lg:top-24">
          <div className="black-template-product-image group relative overflow-hidden rounded-3xl border bg-white">
            {hasDiscount && (
              <Badge variant="destructive" className="absolute start-4 top-4 z-10 px-2.5 py-1 text-sm font-bold">
                -{percentOff}%
              </Badge>
            )}
            {currentImage ? (
              <img
                key={currentImage}
                src={currentImage}
                alt={`${product.name}, image ${currentIndex + 1} of ${gallery.length}`}
                className="aspect-square w-full object-contain p-6 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-300 sm:p-10"
              />
            ) : (
              <div className="flex aspect-square w-full items-center justify-center text-muted-foreground">No image</div>
            )}
            {gallery.length > 1 && (
              <>
                {[
                  { label: 'Previous image', Icon: ChevronLeft, pos: 'start-3', step: -1 },
                  { label: 'Next image', Icon: ChevronRight, pos: 'end-3', step: 1 },
                ].map(({ label, Icon, pos, step }) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    onClick={() => goTo(currentIndex + step)}
                    className={cn(
                      'absolute top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 shadow-md backdrop-blur transition hover:scale-110 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:opacity-0 md:group-hover:opacity-100',
                      pos,
                    )}
                  >
                    <Icon className="size-5 rtl:rotate-180" />
                  </button>
                ))}
                <span className="absolute end-4 bottom-4 rounded-full bg-background/80 px-2.5 py-1 text-xs font-medium tabular-nums backdrop-blur">
                  {currentIndex + 1} / {gallery.length}
                </span>
              </>
            )}
          </div>

          {gallery.length > 1 && (
            <ul className="flex gap-2 overflow-x-auto pb-1" aria-label="Product images">
              {gallery.map((src, i) => (
                <li key={src}>
                  <button
                    type="button"
                    aria-label={`Show image ${i + 1}`}
                    aria-current={i === currentIndex}
                    onClick={() => setActiveImage(src)}
                    className={cn(
                      'size-18 shrink-0 overflow-hidden rounded-xl border bg-white p-1.5 transition-all',
                      i === currentIndex ? 'border-primary ring-2 ring-primary' : 'opacity-60 hover:opacity-100',
                    )}
                  >
                    <img src={src} alt="" className="size-full object-contain" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ── Details ── */}
        <div className="black-template-product-info flex flex-col gap-5">
          <div className="flex flex-wrap gap-2">
            {product.category && <Badge variant="secondary" className="capitalize">{product.category}</Badge>}
            {brandName && <Badge variant="outline">{brandName}</Badge>}
            {product.custom_label && <Badge>{product.custom_label}</Badge>}
          </div>

          <h1 className="text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">{product.name}</h1>

          {averageRating > 0 && (
            <button
              type="button"
              onClick={() => {
                document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              className="flex w-fit items-center gap-2 rounded-md hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <Stars value={averageRating} />
              <span className="text-sm font-semibold">{averageRating.toFixed(1)}</span>
              {reviews.length > 0 && <span className="text-sm text-muted-foreground">({reviews.length} reviews)</span>}
            </button>
          )}

          {/* Price */}
          <div className="black-template-product-price flex flex-wrap items-baseline gap-x-3" aria-live="polite">
            <span className="text-4xl font-extrabold tracking-tight">{formatPrice(displayFinalPrice, currency)}</span>
            {hasDiscount && (
              <>
                <span className="text-lg text-muted-foreground line-through">{formatPrice(beforeDiscount, currency)}</span>
                <Badge variant="secondary" className="text-emerald-700 dark:text-emerald-400">
                  You save {formatPrice(displayDiscount, currency)}
                </Badge>
              </>
            )}
            {variantMutation.isPending && <Loader2 className="size-4 animate-spin text-muted-foreground" aria-label="Updating price" />}
          </div>

          {displayPriceTiers.length > 0 && (
            <div className="space-y-2 rounded-2xl border bg-muted/20 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold">Quantity prices</p>
                <p className="text-sm text-muted-foreground">
                  Selected total: {formatPrice(tieredBasePrice, currency)}
                </p>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {displayPriceTiers.map((tier) => (
                  <button
                    type="button"
                    key={tier.id || tier.quantity}
                    onClick={() => setQuantity(Number(tier.quantity))}
                    className="flex items-center justify-between rounded-xl border bg-background px-3 py-2 text-sm transition-colors hover:border-primary"
                  >
                    <span>{tier.quantity} pieces</span>
                    <span className="font-bold">{formatPrice(tier.final_price ?? tier.price, currency)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stock: green when available, red when low or sold out */}
          <p
            role="status"
            className={cn(
              'flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold',
              isOutOfStock || isLowStock
                ? 'bg-red-500/10 text-red-600 dark:text-red-400'
                : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
            )}
          >
            {isOutOfStock ? (
              <PackageX className="size-4" aria-hidden="true" />
            ) : isLowStock ? (
              <TriangleAlert className="size-4" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="size-4" aria-hidden="true" />
            )}
            {isOutOfStock
              ? 'Out of stock'
              : isLowStock
                ? `Low stock: only ${displayStock} left`
                : displayStock === null
                  ? 'In stock'
                  : `In stock (${displayStock} available)`}
          </p>

          {(product.warrantly_note || product.warranty) && (
            <section className="space-y-3 rounded-2xl border bg-muted/20 p-4 sm:p-5" aria-labelledby="warranty-title">
              <div className="flex items-center gap-3">
                {product.warranty?.logo ? (
                  <img
                    src={product.warranty.logo}
                    alt=""
                    className="size-10 rounded-lg bg-white object-contain p-1"
                  />
                ) : (
                  <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <ShieldCheck className="size-5" aria-hidden="true" />
                  </span>
                )}
                <div>
                  <h2 id="warranty-title" className="text-sm font-semibold">Warranty</h2>
                  {product.warranty?.period && (
                    <p className="text-xs text-muted-foreground">{product.warranty.period}</p>
                  )}
                </div>
              </div>
              {product.warranty?.text && (
                <p className="text-sm leading-relaxed text-muted-foreground">{product.warranty.text}</p>
              )}
              {product.warrantly_note && (
                <p className="border-t pt-3 text-sm leading-relaxed text-foreground/80">
                  {product.warrantly_note}
                </p>
              )}
            </section>
          )}

          {product.description && (
            <section aria-labelledby="desc-title" className="space-y-2 rounded-2xl bg-muted/30 p-4 sm:p-5">
              <h2 id="desc-title" className="text-sm font-semibold">Description</h2>
              <p
                className={cn(
                  'text-sm leading-relaxed whitespace-pre-line text-muted-foreground sm:text-base',
                  !descOpen && 'line-clamp-4',
                )}
              >
                {product.description}
              </p>
              {product.description.length > 220 && (
                <button
                  type="button"
                  onClick={() => setDescOpen((v) => !v)}
                  aria-expanded={descOpen}
                  className="text-sm font-semibold text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {descOpen ? 'Show less' : 'Read more'}
                </button>
              )}
            </section>
          )}

          <details className="group rounded-2xl border px-4 py-3 text-sm open:bg-muted/30">
            <summary className="flex cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
              Price breakdown
              <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <dl className="mt-3 space-y-2">
              <div className="flex justify-between text-muted-foreground"><dt>Base price</dt><dd>{formatPrice(displayPrice, currency)}</dd></div>
              <div className="flex justify-between text-muted-foreground"><dt>Tax</dt><dd>{formatPrice(displayTax, currency)}</dd></div>
              {hasDiscount && (
                <div className="flex justify-between text-emerald-700 dark:text-emerald-400"><dt>Discount</dt><dd>-{formatPrice(displayDiscount, currency)}</dd></div>
              )}
              <Separator className="my-1" />
              <div className="flex justify-between text-base font-bold"><dt>Total</dt><dd>{formatPrice(displayFinalPrice, currency)}</dd></div>
            </dl>
          </details>

          {/* Variations */}
          {attributes.length > 0 && (
            <div className="space-y-5 rounded-2xl border p-4 sm:p-5">
              {attributes.map((attr) => {
                const selectedName = (attr.values || []).find((v) => v.id === selectedAttrValues[attr.id])?.name
                return (
                  <fieldset key={attr.id} className="space-y-2.5">
                    <legend className="text-sm font-semibold">
                      {attr.name}
                      {selectedName && <span className="ms-2 font-normal text-muted-foreground">{selectedName}</span>}
                    </legend>
                    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={attr.name}>
                      {(attr.values || []).map((val) => {
                        const selected = selectedAttrValues[attr.id] === val.id
                        return (
                          <button
                            key={val.id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => handleSelectValue(attr, val)}
                            className={cn(
                              'flex min-h-10 items-center gap-2 rounded-xl border px-4 text-sm font-medium transition-all duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-95',
                              selected
                                ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                                : 'bg-background hover:border-primary/60',
                            )}
                          >
                            {val.image && <img src={val.image} alt="" className="size-6 rounded object-cover" />}
                            {val.name}
                          </button>
                        )
                      })}
                    </div>
                  </fieldset>
                )
              })}
              {mustChooseVariant && (
                <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
                  Choose every option to see the price, stock and image for your selection.
                </p>
              )}
            </div>
          )}

          {/* Quantity + actions (desktop) */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">Quantity</span>
              <div className="flex items-center rounded-xl border" role="group" aria-label="Quantity">
                <Button type="button" variant="ghost" size="icon" disabled={quantity <= 1} onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                  <Minus className="size-4" />
                </Button>
                <span className="w-10 text-center font-semibold tabular-nums" aria-live="polite">{quantity}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={displayStock !== null && quantity >= displayStock}
                  onClick={() => setQuantity((q) => (displayStock === null ? q + 1 : Math.min(displayStock, q + 1)))}
                  aria-label="Increase quantity"
                >
                  <Plus className="size-4" />
                </Button>
              </div>
            </div>

            <div className="hidden grid-cols-2 gap-3 lg:grid">
              <Button type="button" size="lg" variant="outline" className="h-12 gap-2 text-base transition-transform active:scale-[0.98]" disabled={actionDisabled} onClick={handleAddToCart}>
                <ShoppingCart className="size-5" aria-hidden="true" />
                {actionHint ?? 'Add to cart'}
              </Button>
              <Button type="button" size="lg" className="h-12 gap-2 text-base transition-transform active:scale-[0.98]" disabled={actionDisabled} onClick={handleBuyNow}>
                <Zap className="size-5" aria-hidden="true" />
                {actionHint ?? 'Buy now'}
              </Button>
            </div>
          </div>

          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <Truck className="size-4 shrink-0" aria-hidden="true" />
            Shipping is calculated at checkout from your city and zone.
          </p>
        </div>
      </div>

      {/* ── Reviews ── */}
      <section id="reviews" className="black-template-reviews scroll-mt-24 space-y-6" aria-labelledby="reviews-title">
        <div className="flex items-center gap-3 border-b pb-4">
          <h2 id="reviews-title" className="text-2xl font-bold tracking-tight">Customer reviews</h2>
          {reviews.length > 0 && (
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-sm font-bold text-primary tabular-nums">{reviews.length}</span>
          )}
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-5">
            {reviews.length > 0 && <RatingSummary average={averageRating} reviews={reviews} />}

            {/* Only customers who bought this product (can_review from the backend) can write one */}
            {!token ? (
              <div className="space-y-3 rounded-2xl border bg-muted/30 p-5">
                <p className="font-semibold">Bought this product?</p>
                <p className="text-sm text-muted-foreground">Sign in to share your rating with other shoppers.</p>
                <Button asChild variant="outline" size="sm"><Link to="/login">Sign in</Link></Button>
              </div>
            ) : product.can_review ? (
              <div className="space-y-4 rounded-2xl border bg-card p-5">
                <div>
                  <p className="font-semibold">Rate this product</p>
                  <p className="text-xs text-muted-foreground">You bought this item, so your review will show as a verified purchase.</p>
                </div>
                <StarPicker value={reviewRate} onChange={setReviewRate} disabled={reviewMutation.isPending} />
                <Textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Tell others what you liked or didn’t (optional)"
                  aria-label="Review comment"
                  disabled={reviewMutation.isPending}
                />
                <Button
                  className="w-full gap-2"
                  disabled={reviewRate === 0 || reviewMutation.isPending}
                  onClick={() =>
                    reviewMutation.mutate({
                      product_id: product.id,
                      rate: reviewRate,
                      ...(reviewComment.trim() ? { comment: reviewComment.trim() } : {}),
                    })
                  }
                >
                  {reviewMutation.isPending ? <><Loader2 className="size-4 animate-spin" /> Submitting…</> : 'Submit review'}
                </Button>
              </div>
            ) : (
              <p className="flex items-start gap-2 rounded-2xl border bg-muted/30 p-5 text-sm text-muted-foreground">
                <Lock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                Only customers who have received this product can review it.
              </p>
            )}
          </div>

          <div className="lg:col-span-2">
            {reviews.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {reviews.map((r, i) => <ReviewCard key={r.id ?? i} review={r} />)}
              </div>
            ) : (
              <div className="flex h-full min-h-48 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed px-6 py-10 text-center">
                <Star className="size-8 text-muted-foreground" aria-hidden="true" />
                <p className="font-semibold">No reviews yet</p>
                <p className="text-sm text-muted-foreground">Reviews from customers who bought this product will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {recommendedProducts.length > 0 && (
        <section className="space-y-5" aria-labelledby="related-title">
          <h2 id="related-title" className="text-2xl font-bold tracking-tight">You may also like</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
            {recommendedProducts.map((item) => <UpsalingProductCard key={item.id} recommendation={item} />)}
          </div>
        </section>
      )}

      {/* Mobile sticky buy bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t bg-background/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Total</p>
            <p className="text-lg leading-none font-bold">{formatPrice(tieredBasePrice, currency)}</p>
          </div>
          <Button type="button" variant="outline" size="icon" className="ms-auto size-11 shrink-0" disabled={actionDisabled} onClick={handleAddToCart} aria-label="Add to cart">
            <ShoppingCart className="size-5" />
          </Button>
          <Button type="button" className="h-11 flex-1 gap-2" disabled={actionDisabled} onClick={handleBuyNow}>
            <Zap className="size-4" aria-hidden="true" />
            {actionHint ?? 'Buy now'}
          </Button>
        </div>
      </div>
    </div>
  )
}

export function ProductDetailsPage() {
  const { id } = useParams()
  return <ProductDetailsContent key={id} id={id} />
}