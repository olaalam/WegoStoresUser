import { useMemo, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useMutation } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'

function getItemIdentity(item) {
  const productId =
    item.product_id ||
    item.productId ||
    item.product?.id ||
    item.product?.product_id ||
    item.id
  const bundleId =
    item.bundle_id || item.bundleId || item.bundle?.id || item.bundle?.bundle_id
  const valuesIds =
    item.values_ids ||
    item.valuesIds ||
    item.values?.map((value) => value.id || value.value_id).filter(Boolean) ||
    item.variant?.values_ids ||
    []

  return {
    product_id: productId || null,
    bundle_id: bundleId || null,
    values_ids: valuesIds,
  }
}

export function RefundRequestDialog({ order }) {
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState('')
  const [selected, setSelected] = useState({})

  const items = useMemo(
    () =>
      (order?.products || []).map((item, index) => ({
        ...item,
        ...getItemIdentity(item),
        key: item.id || item.product_id || item.bundle_id || index,
        maxQuantity: Math.max(1, Number(item.quantity) || 1),
      })),
    [order],
  )

  const eligibleItems = useMemo(
    () => items.filter((item) => item.product_id || item.bundle_id),
    [items],
  )
  const refundProducts = eligibleItems
    .filter((item) => selected[item.key]?.selected)
    .map((item) => ({
      product_id: item.product_id,
      bundle_id: item.bundle_id,
      values_ids: item.values_ids,
      quantity: Math.min(
        item.maxQuantity,
        Math.max(1, Number(selected[item.key]?.quantity) || 1),
      ),
    }))

  const createRefundMutation = useMutation({
    url: ENDPOINTS.refunds.create,
    method: 'post',
    invalidateKeys: [['refunds'], ['orders']],
    successMessage: 'Refund request submitted successfully',
    onSuccess: () => {
      setOpen(false)
      setReason('')
      setSelected({})
    },
  })

  const toggleItem = (item, checked) => {
    setSelected((current) => ({
      ...current,
      [item.key]: {
        selected: checked,
        quantity: current[item.key]?.quantity || 1,
      },
    }))
  }

  const updateQuantity = (item, quantity) => {
    setSelected((current) => ({
      ...current,
      [item.key]: {
        selected: current[item.key]?.selected || false,
        quantity: Math.min(item.maxQuantity, Math.max(1, Number(quantity) || 1)),
      },
    }))
  }

  const submitRefund = () => {
    if (!reason.trim() || refundProducts.length === 0) return
    createRefundMutation.mutate({
      order_id: order.id,
      reasons: reason.trim(),
      refundProduct: refundProducts,
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <RotateCcw className="size-4" />
          Request refund
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Request a refund</DialogTitle>
          <DialogDescription>
            Select the items and quantities you want to return for order{' '}
            {order.order_number || order.id}.
          </DialogDescription>
        </DialogHeader>

        {eligibleItems.length === 0 ? (
          <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
            This order does not contain item identifiers required for a refund.
          </p>
        ) : (
          <div className="space-y-3">
            {eligibleItems.map((item) => {
              const itemSelection = selected[item.key] || {}
              return (
                <div
                  key={item.key}
                  className="flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center"
                >
                  <label className="flex flex-1 items-center gap-3 text-sm">
                    <input
                      type="checkbox"
                      checked={Boolean(itemSelection.selected)}
                      onChange={(event) => toggleItem(item, event.target.checked)}
                      className="size-4 accent-primary"
                    />
                    <span>
                      <span className="block font-medium">{item.name || item.title || 'Product'}</span>
                      <span className="text-xs text-muted-foreground">
                        Ordered quantity: {item.maxQuantity}
                      </span>
                    </span>
                  </label>
                  <Input
                    type="number"
                    min="1"
                    max={item.maxQuantity}
                    value={itemSelection.quantity || 1}
                    disabled={!itemSelection.selected}
                    onChange={(event) => updateQuantity(item, event.target.value)}
                    aria-label={`Refund quantity for ${item.name || item.title || 'product'}`}
                    className="w-full sm:w-24"
                  />
                </div>
              )
            })}

            <div className="space-y-1.5">
              <label htmlFor="refund-reason" className="text-sm font-medium">
                Reason
              </label>
              <Textarea
                id="refund-reason"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                placeholder="Explain why you want to return these items"
              />
            </div>
          </div>
        )}

        <DialogFooter>
          <Button
            type="button"
            disabled={
              createRefundMutation.isPending ||
              !reason.trim() ||
              refundProducts.length === 0
            }
            onClick={submitRefund}
          >
            {createRefundMutation.isPending ? 'Submitting...' : 'Submit refund request'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
