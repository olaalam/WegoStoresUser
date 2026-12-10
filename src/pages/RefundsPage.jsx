import { useState } from 'react'
import { Package, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { useGet, useSiteConfig } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { formatPrice } from '@/lib/formatters'
import { useAuthStore } from '@/stores/useAuthStore'

const STATUS_VARIANTS = {
  pending: 'secondary',
  approve: 'default',
  reject: 'destructive',
}

export function RefundsPage() {
  const token = useAuthStore((state) => state.token)
  const { data: siteConfig } = useSiteConfig()
  const currency = siteConfig.currency
  const [status, setStatus] = useState('')
  const [selectedId, setSelectedId] = useState('')

  const refundsQuery = useGet({
    queryKey: ['refunds'],
    url: ENDPOINTS.refunds.list,
    params: { page: 1, limit: 10, ...(status ? { status } : {}) },
    enabled: Boolean(token),
  })

  const refundDetailQuery = useGet({
    queryKey: ['refund', selectedId],
    url: ENDPOINTS.refunds.detail(selectedId),
    enabled: Boolean(token && selectedId),
  })

  if (!token) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-dashed py-16 text-center">
        <RotateCcw className="mx-auto mb-3 size-8 text-muted-foreground" />
        <h1 className="text-xl font-semibold">Sign in to view your refunds</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Refund requests require a customer authentication token.
        </p>
        <Button asChild className="mt-5">
          <Link to="/login">Sign in</Link>
        </Button>
      </div>
    )
  }

  const refunds = refundsQuery.data?.refunds || []
  const refund = refundDetailQuery.data?.refund

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Refunds</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review your refund requests and their current status.
        </p>
      </div>

      <div className="max-w-xs space-y-1.5">
        <label className="text-sm font-medium" htmlFor="refund-status">
          Filter by status
        </label>
        <Select
          id="refund-status"
          value={status}
          onChange={(event) => {
            setStatus(event.target.value)
            setSelectedId('')
          }}
        >
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approve">Approved</option>
          <option value="reject">Rejected</option>
        </Select>
      </div>

      {refundsQuery.isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-32 w-full rounded-xl" />
          ))}
        </div>
      ) : refunds.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Package className="mx-auto mb-3 size-8 text-muted-foreground" />
            <p className="font-medium">No refund requests found</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {refunds.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle>Refund for order #{item.order_number}</CardTitle>
                    <CardDescription>
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleString()
                        : 'Recently submitted'}
                    </CardDescription>
                  </div>
                  <Badge
                    variant={STATUS_VARIANTS[item.status] || 'outline'}
                    className="capitalize"
                  >
                    {item.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{item.reasons}</p>
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold">{formatPrice(item.final_price, currency)}</p>
                  <Button
                    variant="outline"
                    onClick={() => setSelectedId(item.id)}
                    disabled={refundDetailQuery.isLoading && selectedId === item.id}
                  >
                    View details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {selectedId && refundDetailQuery.isLoading && (
        <Skeleton className="h-48 w-full rounded-xl" />
      )}

      {refund && (
        <Card>
          <CardHeader>
            <CardTitle>Refund details</CardTitle>
            <CardDescription>{refund.reasons}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="grid gap-3 sm:grid-cols-2">
              <p>
                <span className="text-muted-foreground">Status: </span>
                <strong className="capitalize">{refund.status}</strong>
              </p>
              <p>
                <span className="text-muted-foreground">Refund amount: </span>
                <strong>{formatPrice(refund.final_price, currency)}</strong>
              </p>
            </div>
            {refund.reject_reason && (
              <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3">
                <span className="font-medium">Rejection reason: </span>
                {refund.reject_reason}
              </p>
            )}
            {(refund.products || []).map((item) => (
              <div key={item.id || item.product_id || item.bundle_id} className="flex justify-between gap-3 border-t pt-3">
                <span>{item.name || item.product_name || 'Product'} x {item.quantity}</span>
                <span>{formatPrice(item.final_price, currency)}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
