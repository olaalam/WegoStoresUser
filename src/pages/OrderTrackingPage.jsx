import { useState } from 'react'
import { CheckCircle2, Clock, PackageCheck, Search, Truck } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { useGet } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { FALLBACK_DEMO_ORDER } from '@/lib/fallbackData'
import { formatPrice } from '@/lib/formatters'

export function OrderTrackingPage() {
  const { orderNumber: routeOrderNumber } = useParams()
  const navigate = useNavigate()
  const [inputOrder, setInputOrder] = useState(routeOrderNumber || 'ORD-1001')
  const [activeOrderNumber, setActiveOrderNumber] = useState(routeOrderNumber || 'ORD-1001')

  const { data: order, isLoading, isError } = useGet({
    queryKey: ['order-tracking', activeOrderNumber],
    url: ENDPOINTS.orders.track(activeOrderNumber),
    enabled: Boolean(activeOrderNumber),
    allowStaticFallback: true,
    fallbackData:
      activeOrderNumber.toUpperCase() === 'ORD-1001'
        ? FALLBACK_DEMO_ORDER
        : { ...FALLBACK_DEMO_ORDER, orderNumber: activeOrderNumber },
  })

  const handleTrackSubmit = (e) => {
    e.preventDefault()
    const trimmed = inputOrder.trim()
    if (!trimmed) return
    setActiveOrderNumber(trimmed)
    navigate(`/order-tracking/${encodeURIComponent(trimmed)}`)
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="space-y-2 text-center">
        <Badge variant="secondary" className="gap-1.5">
          <Truck className="size-3.5" />
          Live Order Status
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight">Track Your Order</h1>
        <p className="text-sm text-muted-foreground">
          Enter your order number (try <code className="rounded bg-muted px-1.5 py-0.5">ORD-1001</code>)
          to fetch live fulfillment progress from the backend.
        </p>
      </div>

      <Card>
        <CardContent className="p-4 sm:p-6">
          <form onSubmit={handleTrackSubmit} className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={inputOrder}
                onChange={(e) => setInputOrder(e.target.value)}
                placeholder="Enter order number (e.g. ORD-1001)"
                className="pl-9"
              />
            </div>
            <Button type="submit" className="gap-2">
              <PackageCheck className="size-4" />
              Track Order
            </Button>
          </form>
        </CardContent>
      </Card>

      {isLoading && <Skeleton className="h-72 w-full rounded-xl" />}

      {isError && (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            Could not find an order matching <strong>{activeOrderNumber}</strong>.
          </CardContent>
        </Card>
      )}

      {!isLoading && !isError && order && (
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle>Order {order.orderNumber}</CardTitle>
                  <CardDescription>
                    Carrier: {order.carrier} • Tracking: {order.trackingCode}
                  </CardDescription>
                </div>
                <Badge className="capitalize">{order.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              {(order.steps || []).map((step, idx) => (
                <div key={step.key ?? idx} className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {step.completed ? (
                      <CheckCircle2 className="size-5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Clock className="size-5 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium">{step.label}</p>
                      {step.current && <Badge variant="secondary">Current</Badge>}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {step.date || 'Pending update'}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="text-base">Delivery Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="space-y-1 text-muted-foreground">
                <p className="font-medium text-foreground">
                  {order.shippingAddress?.fullName}
                </p>
                <p>{order.shippingAddress?.address}</p>
                <p>{order.shippingAddress?.city}</p>
                <p className="pt-1 text-xs">
                  Estimated Delivery: <strong>{order.estimatedDelivery}</strong>
                </p>
              </div>

              <Separator />

              <div className="space-y-2">
                {(order.items || []).map((item) => (
                  <div key={item.id} className="flex justify-between gap-2 text-xs">
                    <span className="line-clamp-1 text-muted-foreground">
                      {item.quantity}x {item.title}
                    </span>
                    <span className="font-medium">{formatPrice(item.price)}</span>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>{formatPrice(order.final_price ?? order.total)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
