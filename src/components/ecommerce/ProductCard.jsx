import { useState } from 'react'
import { Eye, Heart, ShoppingCart, Star, Zap } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { ProductQuickView } from '@/components/ecommerce/ProductQuickView'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useCart, useSiteConfig } from '@/hooks'
import { formatPrice } from '@/lib/formatters'
import { cn } from '@/lib/utils'
import { useCartStore } from '@/stores/useCartStore'

const roundBtn =
  'size-9 rounded-full bg-background/90 shadow-sm backdrop-blur transition-all hover:scale-110 hover:bg-background focus-visible:scale-110'

export function ProductCard({ product }) {
  const [quickViewOpen, setQuickViewOpen] = useState(false)
  const { addItem, isMutating } = useCart()
  const { data: siteConfig } = useSiteConfig()
  const currency = siteConfig.currency
  const navigate = useNavigate()
  const wishlist = useCartStore((state) => state.wishlist)
  const toggleWishlist = useCartStore((state) => state.toggleWishlist)

  const brandName = typeof product.brand === 'object' ? product.brand?.name : product.brand
  const inWishlist = wishlist.includes(product.id)
  const hasOptions = Array.isArray(product.attributes) && product.attributes.length > 0
  const outOfStock = product.stockVisible && Number(product.stock ?? 0) <= 0

  const beforeDiscount = Number(product.price ?? 0) + Number(product.tax ?? 0)
  const hasDiscount = Number(product.discount) > 0 && beforeDiscount > Number(product.final_price)
  const percentOff = hasDiscount
    ? Math.round((Number(product.discount) / beforeDiscount) * 100)
    : 0
  const rating = Number(product.rate)

  const handleAddToCart = () => {
    if (hasOptions) {
      setQuickViewOpen(true)
      return
    }
    addItem({ product, valueIds: [], valuesMeta: [], quantity: 1 })
  }

  const handleBuyNow = () => {
    if (hasOptions) {
      setQuickViewOpen(true)
      return
    }
    addItem({ product, valueIds: [], valuesMeta: [], quantity: 1 })
    navigate('/checkout')
  }

  return (
    <>
      <article
        className="product-card group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg focus-within:shadow-lg"
        aria-label={product.name}
      >
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-white">
          <Link to={`/products/${product.id}`} className="block size-full" tabIndex={-1} aria-hidden="true">
            {product.image ? (
              <img
                src={product.image}
                alt=""
                loading="lazy"
                className={cn(
                  'size-full object-contain p-4 transition-transform duration-500 ease-out motion-safe:group-hover:scale-105',
                  outOfStock && 'opacity-50 grayscale',
                )}
              />
            ) : (
              <div className="flex size-full items-center justify-center text-sm text-muted-foreground">
                No image
              </div>
            )}
          </Link>

          <div className="absolute inset-x-2 top-2 flex items-start justify-between">
            <div className="pointer-events-none flex flex-col gap-1">
              {product.custom_label && <Badge>{product.custom_label}</Badge>}
              {hasDiscount && <Badge variant="destructive">-{percentOff}%</Badge>}
              {outOfStock && <Badge variant="secondary">Out of stock</Badge>}
            </div>

            {/* Actions: always visible on touch screens, revealed on hover/focus on desktop */}
            <div className="flex flex-col gap-2 transition-all duration-200 md:translate-x-2 md:opacity-0 md:group-hover:translate-x-0 md:group-hover:opacity-100 md:group-focus-within:translate-x-0 md:group-focus-within:opacity-100">
              <Button
                type="button"
                size="icon"
                variant="secondary"
                className={roundBtn}
                onClick={() => toggleWishlist(product.id)}
                aria-pressed={inWishlist}
                aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart
                  className={cn(
                    'size-4 transition-colors',
                    inWishlist && 'fill-rose-500 text-rose-500',
                  )}
                />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="secondary"
                className={roundBtn}
                onClick={() => setQuickViewOpen(true)}
                aria-label={`Quick view: ${product.name}`}
                aria-haspopup="dialog"
              >
                <Eye className="size-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
          <div className="black-template-product-meta flex items-center justify-between gap-2 text-xs text-muted-foreground">
            <span className="black-template-product-brand truncate">{brandName || '\u00A0'}</span>
            {rating > 0 && (
              <span className="flex shrink-0 items-center gap-1 font-medium text-foreground">
                <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                <span className="sr-only">Rated</span>
                {rating.toFixed(1)}
              </span>
            )}
          </div>

          <h3 className="line-clamp-2 min-h-10 text-sm leading-5 font-medium">
            <Link
              to={`/products/${product.id}`}
              className="rounded-sm outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              {product.name}
            </Link>
          </h3>

          <div className="mt-auto flex flex-wrap items-baseline gap-x-2">
            <span className="text-base font-bold">{formatPrice(product.final_price, currency)}</span>
            {hasDiscount && (
              <span className="text-xs text-muted-foreground line-through">
                <span className="sr-only">Was </span>
                {formatPrice(beforeDiscount, currency)}
              </span>
            )}
          </div>

          <div className="mt-auto grid grid-cols-2 gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="gap-1.5 transition-transform active:scale-95"
              disabled={outOfStock || (isMutating && !hasOptions)}
              onClick={handleAddToCart}
            >
              <ShoppingCart className="size-3.5" aria-hidden="true" />
              {outOfStock ? 'Unavailable' : hasOptions ? 'Options' : 'Add to cart'}
            </Button>
            <Button
              type="button"
              size="sm"
              className="gap-1.5 transition-transform active:scale-95"
              disabled={outOfStock || (isMutating && !hasOptions)}
              onClick={handleBuyNow}
            >
              <Zap className="size-3.5" aria-hidden="true" />
              {outOfStock ? 'Unavailable' : hasOptions ? 'Options' : 'Buy now'}
            </Button>
          </div>
        </div>
      </article>

      <ProductQuickView product={product} open={quickViewOpen} onOpenChange={setQuickViewOpen} />
    </>
  )
}