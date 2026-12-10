import { Minus, Plus, ShieldCheck, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyState } from '@/components/ecommerce/StoreKit'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { useCart, useSiteConfig } from '@/hooks'
import { formatPrice } from '@/lib/formatters'

export function CartPage() {
  const { orderCart, items, isLoading, isMutating, updateItem, removeItem, clearCart } = useCart()
  const { data: siteConfig } = useSiteConfig()
  const currency = siteConfig.currency

  if (isLoading) {
    return (
      <div className="grid gap-8 lg:grid-cols-3" aria-busy="true">
        <div className="space-y-4 lg:col-span-2">
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
        </div>
        <Skeleton className="h-72 rounded-2xl" />
      </div>
    )
  }

  if (!orderCart || items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        description="Add products and they will show up here, ready for checkout."
        action={<Button asChild><Link to="/categories">Start shopping</Link></Button>}
        className="py-24"
      />
    )
  }

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <div className="black-template-cart grid items-start gap-8 lg:grid-cols-3">
      <section className="space-y-4 lg:col-span-2" aria-labelledby="cart-title">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h1 id="cart-title" className="text-3xl font-bold tracking-tight">Shopping cart</h1>
            <p className="text-sm text-muted-foreground">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
          </div>
          <Button variant="ghost" size="sm" disabled={isMutating} onClick={() => clearCart()} className="gap-1.5 text-muted-foreground hover:text-destructive">
            <Trash2 className="size-4" aria-hidden="true" />
            Clear cart
          </Button>
        </div>

        <ul className="space-y-3">
          {items.map((item) => (
            <li key={item.id} className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-left-2 motion-safe:duration-300">
              <Card className="black-template-cart-item transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                  <Link
                    to={item.product_id ? `/products/${item.product_id}` : '/bundles'}
                    className="shrink-0"
                    aria-label={item.name}
                  >
                    <img src={item.image} alt="" className="size-24 rounded-xl bg-white object-contain p-2" />
                  </Link>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <Link
                      to={item.product_id ? `/products/${item.product_id}` : '/bundles'}
                      className="line-clamp-2 font-medium hover:underline"
                    >
                      {item.name}
                    </Link>
                    {item.bundle_id && item.bundle?.bundle_items && (
                      <p className="line-clamp-2 text-xs text-muted-foreground">
                        {item.bundle.bundle_items
                          .map((bundleItem) => bundleItem.product?.name)
                          .filter(Boolean)
                          .join(' + ')}
                      </p>
                    )}
                    {Array.isArray(item.values) && item.values.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {item.values.map((val) => (
                          <Badge key={val.id} variant="secondary" className="text-xs">{val.name}</Badge>
                        ))}
                      </div>
                    )}
                    <div className="flex flex-wrap items-baseline gap-x-2 text-sm">
                      <span className="font-semibold">{formatPrice(item.final_price, currency)}</span>
                      {item.discount > 0 && (
                        <span className="text-xs text-emerald-600 dark:text-emerald-400">You save {formatPrice(item.discount, currency)}</span>
                      )}
                      {item.tax > 0 && (
                        <span className="text-xs text-muted-foreground">Tax {formatPrice(item.tax, currency)}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <div className="flex items-center rounded-lg border" role="group" aria-label={`Quantity for ${item.name}`}>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-9"
                        disabled={isMutating}
                        aria-label={item.quantity <= 1 ? 'Remove item' : 'Decrease quantity'}
                        onClick={() =>
                          item.quantity <= 1
                            ? removeItem({ id: item.id, productId: item.product_id })
                            : updateItem({ id: item.id, productId: item.product_id, quantity: item.quantity - 1 })
                        }
                      >
                        <Minus className="size-4" />
                      </Button>
                      <span className="w-9 text-center text-sm font-medium tabular-nums" aria-live="polite">{item.quantity}</span>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-9"
                        disabled={isMutating}
                        aria-label="Increase quantity"
                        onClick={() => updateItem({ id: item.id, productId: item.product_id, quantity: item.quantity + 1 })}
                      >
                        <Plus className="size-4" />
                      </Button>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      disabled={isMutating}
                      onClick={() => removeItem({ id: item.id, productId: item.product_id })}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <aside className="black-template-order-summary lg:sticky lg:top-24" aria-label="Order summary">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Order summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatPrice(orderCart.price, currency)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Tax</span><span>{formatPrice(orderCart.tax, currency)}</span></div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Discount</span>
              <span className="text-emerald-600 dark:text-emerald-400">-{formatPrice(orderCart.discount, currency)}</span>
            </div>
            <Separator />
            <div className="flex items-baseline justify-between text-lg font-bold">
              <span>Total</span>
              <span>{formatPrice(orderCart.final_price, currency)}</span>
            </div>
            <p className="text-xs text-muted-foreground">Shipping is calculated at checkout from your city and zone.</p>
          </CardContent>
          <CardFooter className="flex-col gap-3">
            <Button asChild className="w-full" size="lg">
              <Link to="/checkout">Go to checkout</Link>
            </Button>
            <Button asChild variant="ghost" size="sm" className="w-full">
              <Link to="/categories">Continue shopping</Link>
            </Button>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="size-3.5" aria-hidden="true" /> Prices are confirmed by the store at checkout
            </p>
          </CardFooter>
        </Card>
      </aside>
    </div>
  )
}