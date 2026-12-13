import { useState } from 'react'
import { CheckCircle2, Clock, Copy, PackageCheck, Search, Star, Truck } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Textarea } from '@/components/ui/textarea'
import { RefundRequestDialog } from '@/components/refunds/RefundRequestDialog'
import { PendingOrderActions } from '@/components/orders/PendingOrderActions'
import { useGet, useMutation, useSiteConfig } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { formatPrice } from '@/lib/formatters'
import { useAuthStore } from '@/stores/useAuthStore'

export function OrderTrackingPage() {
  const { orderNumber: routeOrderNumber } = useParams()
  const navigate = useNavigate()
  const token = useAuthStore((state) => state.token)
  const { data: siteConfig } = useSiteConfig()
  const currency = siteConfig.currency
  const [inputOrder, setInputOrder] = useState(routeOrderNumber || '')
  const [activeOrderNumber, setActiveOrderNumber] = useState(routeOrderNumber || '')
  const [selectedRating, setSelectedRating] = useState(0)
  const [ratingComment, setRatingComment] = useState('')

  const customerOrderSearchQuery = useGet({
    queryKey: ['customer-order-search', activeOrderNumber],
    url: ENDPOINTS.orders.list,
    params: { page: 1, limit: 10, search: activeOrderNumber },
    enabled: Boolean(token && activeOrderNumber),
  })

  const matchingCustomerOrder = customerOrderSearchQuery.data?.orders?.find(
    (customerOrder) => String(customerOrder.order_number) === activeOrderNumber,
  )

  const customerOrderQuery = useGet({
    queryKey: ['customer-order', matchingCustomerOrder?.id],
    url: matchingCustomerOrder?.id
      ? ENDPOINTS.orders.detail(matchingCustomerOrder.id)
      : '',
    enabled: Boolean(token && matchingCustomerOrder?.id),
  })

  const guestTrackingQuery = useGet({
    queryKey: ['order-tracking', activeOrderNumber],
    url: ENDPOINTS.orders.track(activeOrderNumber),
    enabled: Boolean(!token && activeOrderNumber),
  })

  const isLoading = token
    ? customerOrderSearchQuery.isLoading || Boolean(matchingCustomerOrder && customerOrderQuery.isLoading)
    : guestTrackingQuery.isLoading
  const isError = token
    ? customerOrderSearchQuery.isError
      || Boolean(activeOrderNumber && customerOrderSearchQuery.isSuccess && !matchingCustomerOrder)
      || Boolean(matchingCustomerOrder && customerOrderQuery.isError)
    : guestTrackingQuery.isError
  const order = token
    ? customerOrderQuery.data?.order
    : guestTrackingQuery.data?.order
      ?? guestTrackingQuery.data?.data?.order
      ?? guestTrackingQuery.data
  const existingRating = order?.rate != null ? Number(order.rate) : null
  const existingComment = order?.comment || ''
  const ratingValue = existingRating || selectedRating

  const rateOrderMutation = useMutation({
    url: ENDPOINTS.orders.rate,
    method: 'post',
    invalidateKeys: [
      ['orders'],
      ['customer-order', matchingCustomerOrder?.id],
    ],
    successMessage: 'Order rated successfully',
  })
  const displayOrder = order
    ? {
        ...order,
        orderNumber: order.order_number ?? order.orderNumber,
        carrier: order.shiping || order.carrier || 'Standard courier',
        trackingCode: order.shipping_tracking_number ?? order.trackingCode,
        shippingAddress: order.shippingAddress || {
          fullName: order.customer_name,
          address: [
            order.address?.building_num,
            order.address?.street,
            order.address?.address,
          ].filter(Boolean).join(', '),
          city: order.address?.city?.name ?? order.address?.city,
          zone: order.address?.zone?.name ?? order.address?.zone,
          mapUrl: order.address?.map_url ?? order.address?.mapUrl,
        },
        items: (order.items?.length ? order.items : order.products || []).map((item) => ({
          ...item,
          id: item.id ?? item.product_id,
          title: item.title ?? item.name,
          quantity: item.quantity,
          price: item.price ?? item.final_price,
        })),
        final_price: order.final_price ?? order.total,
        steps: order.steps || [
          { key: 'pending', label: 'Order placed', completed: true, current: order.status === 'pending' },
          { key: 'approve', label: 'Order approved', completed: order.status !== 'pending' && order.status !== 'reject' && order.status !== 'canceled', current: order.status === 'approve' },
          { key: 'shipping', label: 'Out for delivery', completed: order.status === 'delivered' || order.shiping_status === 'delivered', current: order.status === 'out_for_deliver' || order.shiping_status === 'out_for_delivery' || order.shiping_status === 'out_for_deliver' },
          { key: 'delivered', label: 'Delivered', completed: order.status === 'delivered' || order.shiping_status === 'delivered', current: order.status === 'delivered' || order.shiping_status === 'delivered' },
        ],
      }
    : null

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
          Enter your order number to fetch live fulfillment progress from the backend.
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
                placeholder="Enter order number"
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

      {!isLoading && !isError && displayOrder && (
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="flex items-center gap-1.5">
                    <span>Order {displayOrder.orderNumber}</span>
                    {displayOrder.orderNumber != null && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        aria-label="Copy order number"
                        title="Copy order number"
                        onClick={async () => {
                          try {
                            if (!navigator.clipboard?.writeText) {
                              throw new Error('Clipboard access is unavailable')
                            }
                            await navigator.clipboard.writeText(String(displayOrder.orderNumber))
                            toast.success('Order number copied')
                          } catch (error) {
                            toast.error(error.message || 'Could not copy order number')
                          }
                        }}
                      >
                        <Copy aria-hidden="true" />
                      </Button>
                    )}
                  </CardTitle>
                  <CardDescription>
                    Carrier: {displayOrder.carrier} • Tracking: {displayOrder.trackingCode || 'Pending'}
                  </CardDescription>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="capitalize">{displayOrder.status}</Badge>
                  {token && displayOrder.status === 'pending' && order?.id && (
                    <PendingOrderActions order={order} />
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              {(displayOrder.steps || []).map((step, idx) => (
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
                  {displayOrder.shippingAddress?.fullName}
                </p>
                <p>{displayOrder.shippingAddress?.address}</p>
                <p>{[displayOrder.shippingAddress?.zone, displayOrder.shippingAddress?.city].filter(Boolean).join(', ')}</p>
                {displayOrder.shippingAddress?.mapUrl && (
                  <a
                    href={displayOrder.shippingAddress.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-primary underline"
                  >
                    Open in Google Maps
                  </a>
                )}
                <p className="pt-1 text-xs">
                  Shipping status: <strong>{displayOrder.shiping_status || 'Pending'}</strong>
                </p>
              </div>

              <Separator />

              <div className="space-y-2">
                {(displayOrder.items || []).map((item) => (
                  <div key={item.id} className="flex justify-between gap-2 text-xs">
                    <span className="line-clamp-1 text-muted-foreground">
                      {item.quantity}x {item.title}
                    </span>
                    <span className="font-medium">{formatPrice(item.price, currency)}</span>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>{formatPrice(displayOrder.final_price ?? displayOrder.total, currency)}</span>
              </div>
            </CardContent>
          </Card>

          {token && displayOrder.status === 'delivered' && (
            <Card className="md:col-span-3">
              <CardHeader>
                <CardTitle className="text-base">
                  {existingRating ? 'Your rating' : 'Rate this order'}
                </CardTitle>
                <CardDescription>
                  {existingRating
                    ? 'This delivered order has already been rated.'
                    : 'Choose a rating from 1 to 5 and optionally add a comment.'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-1" aria-label="Order rating">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      disabled={Boolean(existingRating) || rateOrderMutation.isPending}
                      onClick={() => setSelectedRating(value)}
                      className="rounded-sm p-1 disabled:cursor-not-allowed"
                      aria-label={`Rate ${value} out of 5`}
                    >
                      <Star
                        className={`size-6 ${
                          value <= ratingValue
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-muted-foreground'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                {existingRating ? (
                  existingComment && (
                    <p className="rounded-lg border bg-muted/30 p-3 text-sm">
                      {existingComment}
                    </p>
                  )
                ) : (
                  <>
                    <Textarea
                      value={ratingComment}
                      onChange={(event) => setRatingComment(event.target.value)}
                      placeholder="Share your experience (optional)"
                    />
                    <Button
                      disabled={ratingValue === 0 || rateOrderMutation.isPending}
                      onClick={() =>
                        rateOrderMutation.mutate({
                          order_id: order.id,
                          rate: ratingValue,
                          comment: ratingComment.trim() || null,
                        })
                      }
                    >
                      {rateOrderMutation.isPending ? 'Submitting...' : 'Submit rating'}
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          )}

          {displayOrder?.status === 'delivered' && (
            <Card className="md:col-span-3">
              <CardHeader>
                <CardTitle className="text-base">Refunds</CardTitle>
                <CardDescription>
                  Request a refund for one or more items from this order.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RefundRequestDialog order={order} />
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
