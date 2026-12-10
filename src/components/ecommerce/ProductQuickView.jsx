import { useMemo, useState } from 'react'
import { CheckCircle2, ExternalLink, Loader2, Minus, Plus, ShoppingCart, Star, Zap } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { useCart, useGet, useMutation, useSiteConfig } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { formatPrice } from '@/lib/formatters'
import { normalizeProduct } from '@/lib/normalizers'
import { cn } from '@/lib/utils'

/*
 * The dialog body is mounted only while the dialog is open, so quantity, selected
 * options and the active image reset every time the user opens a different product.
 * It reuses the ['product', id] query key from ProductDetailsPage, so opening the
 * full page afterwards is instant.
 */
function QuickViewBody({ product: cardProduct, onClose }) {
  const [quantity, setQuantity] = useState(1)
  const [imageIndex, setImageIndex] = useState(0)
  const [selected, setSelected] = useState({})
  const [activeVariant, setActiveVariant] = useState(null)
  const { addItem, isMutating } = useCart()
  const { data: siteConfig } = useSiteConfig()
  const currency = siteConfig.currency
  const navigate = useNavigate()

  const { data, isLoading } = useGet({
    queryKey: ['product', cardProduct.id],
    url: ENDPOINTS.products.detail(cardProduct.id),
  })

  const product = useMemo(
    () => normalizeProduct(data?.product ?? data) || cardProduct,
    [data, cardProduct],
  )

  const variantMutation = useMutation({
    url: ENDPOINTS.products.variant,
    method: 'post',
    showErrorToast: false,
    onSuccess: (res) => setActiveVariant(res?.variant ?? null),
    onError: () => setActiveVariant(null),
  })

  const attributes = product.attributes || []
  const selectedValueIds = Object.values(selected).filter(Boolean)
  const mustChoose = attributes.length > 0 && selectedValueIds.length < attributes.length

  const gallery = useMemo(() => {
    const base = product.images?.length ? product.images : [product.image].filter(Boolean)
    const v = activeVariant?.image
    return v && !base.includes(v) ? [v, ...base] : base
  }, [product, activeVariant])

  const price = activeVariant?.price ?? product.price
  const tax = activeVariant?.tax ?? product.tax
  const discount = activeVariant?.discount ?? product.discount
  const finalPrice = activeVariant?.final_price ?? product.final_price
  const beforeDiscount = Number(price) + Number(tax)

  const variantHasStock =
    activeVariant && Object.prototype.hasOwnProperty.call(activeVariant, 'quantity')
  const stock = variantHasStock
    ? Number(activeVariant.quantity ?? 0)
    : product.stockVisible
      ? Number(product.stock ?? 0)
      : null
  const soldOut = stock !== null && stock <= 0

  const brandName = typeof product.brand === 'object' ? product.brand?.name : product.brand
  const rating = Number(product.rate)

  const pickValue = (attrId, valueId) => {
    const next = { ...selected, [attrId]: valueId }
    setSelected(next)
    const ids = Object.values(next).filter(Boolean)
    if (ids.length === attributes.length) {
      variantMutation.mutate({ product_id: product.id, value_ids: ids })
    }
  }

  const handleAdd = () => {
    addItem({
      product: {
        ...product,
        image: activeVariant?.image || product.image,
        price,
        tax,
        discount,
        final_price: finalPrice,
      },
      valueIds: selectedValueIds,
      valuesMeta: attributes.flatMap((a) =>
        (a.values || []).filter((v) => v.id === selected[a.id]),
      ),
      quantity,
    })
    onClose()
  }

  const handleBuyNow = () => {
    addItem({
      product: {
        ...product,
        image: activeVariant?.image || product.image,
        price,
        tax,
        discount,
        final_price: finalPrice,
      },
      valueIds: selectedValueIds,
      valuesMeta: attributes.flatMap((a) =>
        (a.values || []).filter((v) => v.id === selected[a.id]),
      ),
      quantity,
    })
    onClose()
    navigate('/checkout')
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Gallery */}
      <div className="space-y-3">
        <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl border bg-white p-6">
          {gallery[imageIndex] ? (
            <img
              key={gallery[imageIndex]}
              src={gallery[imageIndex]}
              alt={`${product.name}, image ${imageIndex + 1} of ${gallery.length}`}
              className="max-h-full w-auto object-contain motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-300"
            />
          ) : (
            <span className="text-sm text-muted-foreground">No image</span>
          )}
        </div>
        {gallery.length > 1 && (
          <ul className="flex gap-2 overflow-x-auto pb-1" aria-label="Product images">
            {gallery.map((src, i) => (
              <li key={src + i}>
                <button
                  type="button"
                  onClick={() => setImageIndex(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-current={i === imageIndex}
                  className={cn(
                    'size-16 shrink-0 overflow-hidden rounded-lg border bg-white p-1 transition-all',
                    i === imageIndex
                      ? 'ring-2 ring-primary'
                      : 'opacity-70 hover:opacity-100',
                  )}
                >
                  <img src={src} alt="" className="size-full object-contain" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-col gap-4">
        <DialogHeader className="space-y-2 text-start">
          <div className="flex flex-wrap items-center gap-2">
            {brandName && <Badge variant="outline">{brandName}</Badge>}
            {product.custom_label && <Badge>{product.custom_label}</Badge>}
            {Number(discount) > 0 && (
              <Badge variant="destructive">Save {formatPrice(discount, currency)}</Badge>
            )}
          </div>
          <DialogTitle className="text-xl leading-snug sm:text-2xl">{product.name}</DialogTitle>
          <DialogDescription className="sr-only">
            Quick view of {product.name}. Choose options and add it to your cart.
          </DialogDescription>
        </DialogHeader>

        {rating > 0 && (
          <div className="flex items-center gap-1.5 text-sm">
            <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
            <span className="font-semibold">{rating.toFixed(1)}</span>
            <span className="text-muted-foreground">customer rating</span>
          </div>
        )}

        <div className="flex items-baseline gap-3" aria-live="polite">
          <span className="text-3xl font-bold">{formatPrice(finalPrice, currency)}</span>
          {Number(discount) > 0 && beforeDiscount > Number(finalPrice) && (
            <span className="text-base text-muted-foreground line-through">
              {formatPrice(beforeDiscount, currency)}
            </span>
          )}
          {variantMutation.isPending && (
            <Loader2 className="size-4 animate-spin text-muted-foreground" aria-label="Updating price" />
          )}
        </div>

        <p
          className={cn(
            'flex items-center gap-2 text-sm font-medium',
            soldOut ? 'text-destructive' : 'text-emerald-600 dark:text-emerald-400',
          )}
        >
          <CheckCircle2 className="size-4" aria-hidden="true" />
          {stock === null ? 'Available' : soldOut ? 'Out of stock' : `In stock (${stock} left)`}
        </p>

        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-9 w-full" />
          </div>
        ) : (
          attributes.map((attr) => (
            <fieldset key={attr.id} className="space-y-2">
              <legend className="text-sm font-medium">{attr.name}</legend>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={attr.name}>
                {(attr.values || []).map((val) => {
                  const active = selected[attr.id] === val.id
                  return (
                    <Button
                      key={val.id}
                      type="button"
                      size="sm"
                      role="radio"
                      aria-checked={active}
                      variant={active ? 'default' : 'outline'}
                      className="transition-transform active:scale-95"
                      onClick={() => pickValue(attr.id, val.id)}
                    >
                      {val.name}
                    </Button>
                  )
                })}
              </div>
            </fieldset>
          ))
        )}

        {product.description && (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>
        )}

        <div className="mt-auto space-y-3 pt-2">
          <div className="flex items-center justify-center gap-3">
            <div className="flex items-center rounded-lg border" role="group" aria-label="Quantity">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                <Minus className="size-4" />
              </Button>
              <span className="w-10 text-center font-medium tabular-nums" aria-live="polite">
                {quantity}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Increase quantity"
                onClick={() =>
                  setQuantity((q) => (stock === null ? q + 1 : Math.min(stock || 99, q + 1)))
                }
              >
                <Plus className="size-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button
              type="button"
              size="lg"
              variant="outline"
              className="gap-2 transition-transform active:scale-[0.98]"
              disabled={isMutating || soldOut || mustChoose}
              onClick={handleAdd}
            >
              <ShoppingCart className="size-4" aria-hidden="true" />
              {mustChoose ? 'Select options' : 'Add to cart'}
            </Button>
            <Button
              type="button"
              size="lg"
              className="gap-2 transition-transform active:scale-[0.98]"
              disabled={isMutating || soldOut || mustChoose}
              onClick={handleBuyNow}
            >
              <Zap className="size-4" aria-hidden="true" />
              {soldOut ? 'Out of stock' : mustChoose ? 'Select options' : 'Buy now'}
            </Button>
          </div>

          <Button asChild variant="link" className="h-auto gap-1.5 p-0 text-sm">
            <Link to={`/products/${product.id}`} onClick={onClose}>
              View full details
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

export function ProductQuickView({ product, open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-3xl">
        <QuickViewBody product={product} onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}