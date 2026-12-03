import { useState } from 'react'
import { Heart, Package, ShoppingCart, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { useCart } from '@/hooks'
import { formatPrice } from '@/lib/formatters'
import { cn } from '@/lib/utils'
import { useCartStore } from '@/stores/useCartStore'

export function ProductCard({ product }) {
  const [imgError, setImgError] = useState(false)
  const { addItem, isMutating } = useCart()
  const toggleWishlist = useCartStore((state) => state.toggleWishlist)
  const isWishlisted = useCartStore((state) => state.wishlist.includes(product.id))
  const outOfStock =
    product.stockVisible === true && Number(product.stock ?? 0) <= 0

  const handleAddToCart = () => {
    addItem({ product, quantity: 1 })
  }

  const handleToggleWishlist = () => {
    const added = toggleWishlist(product.id)
    toast(added ? 'Saved to wishlist' : 'Removed from wishlist', {
      description: product.name,
    })
  }

  return (
    <Card className="group flex flex-col overflow-hidden transition-shadow hover:shadow-md">
      <CardHeader className="relative p-0">
        <Link
          to={`/products/${product.id}`}
          className="flex aspect-square items-center justify-center bg-white p-6"
        >
          {product.image && !imgError ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              onError={() => setImgError(true)}
              className="max-h-48 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <Package className="size-12 text-muted-foreground/40" />
          )}
        </Link>

        <Button
          type="button"
          variant="secondary"
          size="icon"
          onClick={handleToggleWishlist}
          aria-label="Toggle wishlist"
          className="absolute top-3 right-3 size-8 rounded-full shadow-sm"
        >
          <Heart
            className={cn(
              'size-4',
              isWishlisted ? 'fill-destructive text-destructive' : 'text-muted-foreground',
            )}
          />
        </Button>

        {product.discountPercentage && (
          <Badge variant="destructive" className="absolute top-3 left-3">
            -{product.discountPercentage}%
          </Badge>
        )}
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-2 pt-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {product.category && (
            <Badge variant="secondary" className="capitalize">
              {product.category}
            </Badge>
          )}
          {product.brand && <Badge variant="outline">{product.brand}</Badge>}
        </div>

        <Link
          to={`/products/${product.id}`}
          className="line-clamp-2 font-medium leading-snug hover:underline"
        >
          {product.name}
        </Link>

        <div className="mt-auto space-y-0.5">
          {product.rate != null && Number(product.rate) > 0 && (
            <div className="flex items-center gap-1 text-xs font-medium">
              <Star className="size-3.5 fill-amber-400 text-amber-400" />
              <span>{Number(product.rate).toFixed(1)}</span>
            </div>
          )}
          <div className="flex items-baseline gap-2">
            <p className="text-lg font-bold">{formatPrice(product.final_price)}</p>
            {product.before_discount_price && (
              <p className="text-sm text-muted-foreground line-through">
                {formatPrice(product.before_discount_price)}
              </p>
            )}
          </div>
          {product.tax > 0 && (
            <p className="text-[11px] text-muted-foreground">
              Incl. tax {formatPrice(product.tax)}
            </p>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <Button
          onClick={handleAddToCart}
          disabled={isMutating || outOfStock}
          className="w-full gap-2"
        >
          <ShoppingCart className="size-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
}
