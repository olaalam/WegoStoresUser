import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { useCart } from '@/hooks'
import { formatPrice } from '@/lib/formatters'

export function CartPage() {
  const {
    orderCart,
    items,
    isLoading,
    isMutating,
    updateItem,
    removeItem,
    clearCart,
  } = useCart()

  if (isLoading) {
    return (
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Skeleton className="h-28 rounded-xl" />
          <Skeleton className="h-28 rounded-xl" />
        </div>
        <Skeleton className="h-64 rounded-xl" />
      </div>
    )
  }

  if (!orderCart || items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed py-20 text-center">
        <ShoppingBag className="size-10 text-muted-foreground" />
        <div className="space-y-1">
          <h1 className="text-xl font-semibold">Your cart is empty</h1>
          <p className="text-sm text-muted-foreground">
            Browse the storefront and add products to get started.
          </p>
        </div>
        <Button asChild>
          <Link to="/categories">Continue Shopping</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Shopping Cart</h1>
          <Button
            variant="ghost"
            size="sm"
            disabled={isMutating}
            onClick={() => clearCart()}
          >
            Clear Cart
          </Button>
        </div>

        <div className="space-y-4">
          {items.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                <img
                  src={item.image}
                  alt={item.name}
                  className="size-20 shrink-0 rounded-lg bg-white object-contain p-2"
                />

                <div className="min-w-0 flex-1 space-y-1.5">
                  <Link
                    to={`/products/${item.product_id}`}
                    className="line-clamp-1 font-medium hover:underline"
                  >
                    {item.name}
                  </Link>

                  {Array.isArray(item.values) && item.values.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {item.values.map((val) => (
                        <Badge key={val.id} variant="secondary" className="text-xs">
                          {val.name}
                        </Badge>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-baseline gap-2 text-sm">
                    <span className="font-semibold">{formatPrice(item.final_price)}</span>
                    {item.discount > 0 && (
                      <span className="text-xs text-emerald-600 dark:text-emerald-400">
                        Saved {formatPrice(item.discount)}
                      </span>
                    )}
                    {item.tax > 0 && (
                      <span className="text-xs text-muted-foreground">
                        (Tax: {formatPrice(item.tax)})
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <div className="flex items-center rounded-lg border">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="size-8"
                      disabled={isMutating}
                      onClick={() =>
                        item.quantity <= 1
                          ? removeItem({ id: item.id, productId: item.product_id })
                          : updateItem({
                              id: item.id,
                              productId: item.product_id,
                              quantity: item.quantity - 1,
                            })
                      }
                    >
                      <Minus className="size-3.5" />
                    </Button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="size-8"
                      disabled={isMutating}
                      onClick={() =>
                        updateItem({
                          id: item.id,
                          productId: item.product_id,
                          quantity: item.quantity + 1,
                        })
                      }
                    >
                      <Plus className="size-3.5" />
                    </Button>
                  </div>

                  <Button
                    size="icon"
                    variant="ghost"
                    disabled={isMutating}
                    onClick={() => removeItem({ id: item.id, productId: item.product_id })}
                    aria-label="Remove item"
                  >
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <Card>
          <CardHeader>
            <CardTitle>Cart Totals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal (Price)</span>
              <span>{formatPrice(orderCart.price)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tax</span>
              <span>{formatPrice(orderCart.tax)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Discount</span>
              <span className="text-emerald-600 dark:text-emerald-400">
                -{formatPrice(orderCart.discount)}
              </span>
            </div>
            <Separator />
            <div className="flex justify-between text-base font-bold">
              <span>Final Price</span>
              <span>{formatPrice(orderCart.final_price)}</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full" size="lg">
              <Link to="/checkout">Proceed to Checkout</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
