import { useState } from 'react'
import { Package, ShoppingBag, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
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
      <div className="mx-auto max-w-lg rounded-2xl border border-dashed py-16 text-center">
        <ShoppingBag className="mx-auto mb-3 size-8 text-muted-foreground" />
        <h1 className="text-xl font-semibold">Sign in to view your orders</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Order history requires a customer authentication token.
        </p>
        <Button asChild className="mt-5">
          <Link to="/login">Sign in</Link>
        </Button>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-36 w-full rounded-xl" />
        ))}
      </div>
    )
  }

  const orders = data?.orders || []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Orders</h1>
        <p className="mt-1 text-sm text-muted-foreground">View and track your recent orders.</p>
      </div>

      <div className="max-w-xs space-y-1.5">
        <label className="text-sm font-medium" htmlFor="order-status">Filter by status</label>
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

      {orders.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Package className="mx-auto mb-3 size-8 text-muted-foreground" />
            <p className="font-medium">No orders found</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <Card key={order.id}>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <CardTitle>Order #{order.order_number}</CardTitle>
                    <CardDescription>
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleString()
                        : 'Recently placed'}
                    </CardDescription>
                  </div>
                  <Badge className="capitalize">{order.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center justify-between gap-4">
                <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm sm:grid-cols-3">
                  <div>
                    <p className="text-muted-foreground">Total</p>
                    <p className="font-semibold">{formatPrice(order.final_price, currency)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Payment</p>
                    <p className="font-semibold">
                      {order.payment_method_details?.name || order.payment_method || '-'}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Shipping</p>
                    <p className="font-semibold capitalize">
                      {order.shiping_status || 'Pending'}
                    </p>
                  </div>
                  {order.rate != null && (
                    <div>
                      <p className="text-muted-foreground">Rating</p>
                      <p className="flex items-center gap-1 font-semibold">
                        {order.rate}
                        <Star className="size-3.5 fill-amber-400 text-amber-400" />
                      </p>
                    </div>
                  )}
                </div>
                <Button variant="outline" asChild>
                  <Link to={`/order-tracking/${encodeURIComponent(order.order_number)}`}>
                    View details
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
