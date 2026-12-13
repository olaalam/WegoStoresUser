import { useState } from 'react'
import {
  ArrowUpRight,
  CalendarDays,
  CreditCard,
  Package,
  PackageCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Select } from '@/components/ui/select'
import { useGet, useSiteConfig } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { formatPrice } from '@/lib/formatters'
import { useAuthStore } from '@/stores/useAuthStore'

export function OrdersPage() {
  const token = useAuthStore((state) => state.token)
  const [status, setStatus] = useState('')
  const { data: siteConfig } = useSiteConfig()
  const currency = siteConfig.currency

  const { data, isLoading } = useGet({
    queryKey: ['orders'],
    url: ENDPOINTS.orders.list,
    params: { page: 1, limit: 10, ...(status ? { status } : {}) },
    enabled: Boolean(token),
  })

  if (!token) {
    return (
      <Card className="mx-auto max-w-lg border-dashed">
        <CardContent className="flex flex-col items-center px-6 py-16 text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <ShoppingBag className="size-7" />
          </div>
          <h1 className="text-xl font-semibold">Sign in to view your orders</h1>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Sign in to check order details, payment information, and delivery progress.
          </p>
          <Button asChild className="mt-6">
            <Link to="/login">Sign in</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <Skeleton className="h-36 w-full rounded-2xl" />
        <Skeleton className="h-20 w-full rounded-2xl" />
        {Array.from({ length: 2 }).map((_, index) => (
          <Skeleton key={index} className="h-48 w-full rounded-2xl" />
        ))}
      </div>
    )
  }

  const orders = data?.orders || []
  const orderCount = data?.pagination?.total ?? orders.length

  return (
    <div className="mx-auto max-w-6xl space-y-6 sm:space-y-8">
      <section className="overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/10 via-background to-muted/30 p-5 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm sm:size-14">
              <ShoppingBag className="size-6 sm:size-7" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Account
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">My Orders</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Review your purchases and follow each delivery.
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="gap-1.5 self-start px-3 py-1.5 sm:self-center">
            <PackageCheck className="size-4" />
            {orderCount} {orderCount === 1 ? 'order' : 'orders'}
          </Badge>
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border bg-card p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div>
          <h2 className="font-semibold">Order history</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Filter your orders by their current status.
          </p>
        </div>
        <div className="w-full space-y-1.5 sm:max-w-xs">
          <label className="text-sm font-medium" htmlFor="order-status">Status</label>
          <Select
            id="order-status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="approve">Approved</option>
            <option value="out_for_deliver">Out for delivery</option>
            <option value="delivered">Delivered</option>
            <option value="reject">Rejected</option>
            <option value="canceled">Canceled</option>
            <option value="returned">Returned</option>
          </Select>
        </div>
      </section>

      {orders.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center px-6 py-14 text-center">
            <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <Package className="size-7" />
            </div>
            <h2 className="font-semibold">No orders found</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {status
                ? `There are no orders with status "${status.replace(/_/g, ' ')}".`
                : 'Your orders will appear here after you place one.'}
            </p>
            {status && (
              <Button variant="outline" className="mt-5" onClick={() => setStatus('')}>
                Clear filter
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <Card
              key={order.id}
              className="group overflow-hidden border-border/70 transition-shadow hover:shadow-md"
            >
              <div className="h-1 bg-primary/70" />
              <CardContent className="space-y-5 p-4 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Package className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-semibold tracking-tight">
                        Order #{order.order_number}
                      </h2>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <CalendarDays className="size-3.5" />
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleString()
                          : 'Recently placed'}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                    {order.rate != null && (
                      <Badge variant="outline" className="gap-1">
                        <Star className="size-3.5 fill-amber-400 text-amber-400" />
                        {order.rate}/5
                      </Badge>
                    )}
                    <Badge className="capitalize">{order.status}</Badge>
                    <Button variant="outline" asChild className="gap-2">
                      <Link to={`/order-tracking/${encodeURIComponent(order.order_number)}`}>
                        View details
                        <ArrowUpRight className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className="grid gap-3 border-t pt-4 sm:grid-cols-3">
                  <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-background text-primary shadow-sm">
                      <PackageCheck className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">Order total</p>
                      <p className="mt-0.5 truncate text-sm font-semibold">
                        {formatPrice(order.final_price, currency)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-background text-primary shadow-sm">
                      <CreditCard className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">Payment</p>
                      <p className="mt-0.5 truncate text-sm font-semibold">
                        {order.payment_method_details?.name || order.payment_method || '-'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-background text-primary shadow-sm">
                      <Truck className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">Shipping</p>
                      <p className="mt-0.5 truncate text-sm font-semibold capitalize">
                        {(order.shiping_status || 'Pending').replace(/_/g, ' ')}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
