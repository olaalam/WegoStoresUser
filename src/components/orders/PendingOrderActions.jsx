import { useState } from 'react'
import { Ban, Pencil, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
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
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useGet, useMutation } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'

function getEditableItems(products = []) {
  return (Array.isArray(products) ? products : []).map((item, index) => {
    const productId =
      item.product_id ||
      item.productId ||
      item.product?.id ||
      item.product?.product_id ||
      item.id
    const bundleId =
      item.bundle_id || item.bundleId || item.bundle?.id || item.bundle?.bundle_id
    const valueIds =
      item.values_ids ||
      item.value_ids ||
      item.valuesIds ||
      item.values?.map((value) => value.id || value.value_id).filter(Boolean) ||
      item.variant?.values_ids ||
      []

    return {
      key: item.id || productId || bundleId || index,
      product_id: bundleId ? null : productId || null,
      bundle_id: bundleId || null,
      value_ids: Array.isArray(valueIds) ? valueIds : [],
      name: item.name || item.product?.name || item.bundle?.name || 'Order item',
      quantity: Math.max(1, Number(item.quantity) || 1),
    }
  })
}

export function PendingOrderActions({ order }) {
  const [editOpen, setEditOpen] = useState(false)
  const [cancelOpen, setCancelOpen] = useState(false)
  const [items, setItems] = useState(() => getEditableItems(order.products))
  const [addressId, setAddressId] = useState('')
  const [shippingCarrier, setShippingCarrier] = useState(
    typeof order.shiping === 'string' ? order.shiping : '',
  )
  const [shippingPrice, setShippingPrice] = useState(
    order.shiping_price == null ? '' : String(order.shiping_price),
  )
  const [paymentChoice, setPaymentChoice] = useState('keep')
  const [receiptFile, setReceiptFile] = useState(null)
  const [cancelReason, setCancelReason] = useState('')

  const addressesQuery = useGet({
    queryKey: ['addresses'],
    url: ENDPOINTS.addresses.list,
    enabled: Boolean(editOpen),
    showErrorToast: true,
  })
  const paymentMethodsQuery = useGet({
    queryKey: ['lookups', 'payment-methods'],
    url: ENDPOINTS.lookups.paymentMethods,
    includeLangParam: false,
    acceptLanguageHeader: true,
    enabled: Boolean(editOpen),
    showErrorToast: true,
  })

  const invalidateOrderKeys = [
    ['orders'],
    ['customer-order', order.id],
    ['customer-order-search'],
  ]

  const updateOrderMutation = useMutation({
    url: ENDPOINTS.orders.update(order.id),
    method: 'put',
    invalidateKeys: invalidateOrderKeys,
    successMessage: 'Order updated successfully',
    onSuccess: () => setEditOpen(false),
  })
  const cancelOrderMutation = useMutation({
    url: ENDPOINTS.orders.update(order.id),
    method: 'put',
    invalidateKeys: invalidateOrderKeys,
    successMessage: 'Order canceled successfully',
    onSuccess: () => {
      setCancelOpen(false)
      setCancelReason('')
    },
  })

  const addresses = addressesQuery.data?.addresses || []
  const manualPaymentMethods = paymentMethodsQuery.data?.payment_methods || []

  const openEditDialog = (open) => {
    if (open) {
      setItems(getEditableItems(order.products))
      setAddressId('')
      setShippingCarrier(typeof order.shiping === 'string' ? order.shiping : '')
      setShippingPrice(order.shiping_price == null ? '' : String(order.shiping_price))
      setPaymentChoice('keep')
      setReceiptFile(null)
    }
    setEditOpen(open)
  }

  const submitEdit = (event) => {
    event.preventDefault()

    if (items.length === 0) {
      toast.error('An order must contain at least one item.')
      return
    }
    if (items.some((item) => !item.product_id && !item.bundle_id)) {
      toast.error('Could not identify one or more order items.')
      return
    }

    const carrier = shippingCarrier.trim()
    if (carrier && (shippingPrice === '' || !Number.isFinite(Number(shippingPrice)) || Number(shippingPrice) < 0)) {
      toast.error('Enter a valid shipping price for the selected carrier.')
      return
    }

    const payload = {
      items: items.map(({ product_id, bundle_id, value_ids, quantity }) => ({
        ...(product_id ? { product_id } : {}),
        ...(bundle_id ? { bundle_id } : {}),
        value_ids,
        quantity: Math.max(1, Number(quantity) || 1),
      })),
      shiping: carrier || false,
      shiping_price: carrier ? Number(shippingPrice) : 0,
      ...(addressId ? { address_id: addressId } : {}),
    }

    if (paymentChoice === 'cash') {
      payload.payment_method = 'cash'
      payload.payment_method_id = null
    } else if (paymentChoice.startsWith('manual:')) {
      const methodId = paymentChoice.slice('manual:'.length)
      const paymentMethod = manualPaymentMethods.find(
        (method) => String(method.id) === methodId,
      )
      if (!paymentMethod) {
        toast.error('The selected payment method is no longer available.')
        return
      }

      const hasExistingReceipt =
        String(order.payment_method_id) === methodId && Boolean(order.receipt)
      if (!receiptFile && !hasExistingReceipt) {
        toast.error('Upload a payment receipt for the selected manual method.')
        return
      }

      payload.payment_method = paymentMethod.name
      payload.payment_method_id = methodId
      if (!receiptFile && hasExistingReceipt) payload.receipt = order.receipt
    }

    if (receiptFile && paymentChoice.startsWith('manual:')) {
      const formData = new FormData()
      Object.entries(payload).forEach(([key, value]) => {
        formData.append(key, key === 'items' ? JSON.stringify(value) : String(value))
      })
      formData.append('receipt', receiptFile)
      updateOrderMutation.mutate(formData)
      return
    }

    updateOrderMutation.mutate(payload)
  }

  const submitCancel = (event) => {
    event.preventDefault()
    cancelOrderMutation.mutate({
      status: 'canceled',
      reject_reason: cancelReason.trim() || null,
    })
  }

  const selectedManualMethodId = paymentChoice.startsWith('manual:')
    ? paymentChoice.slice('manual:'.length)
    : ''
  const selectedManualMethodNeedsReceipt =
    Boolean(selectedManualMethodId) &&
    !(
      String(order.payment_method_id) === selectedManualMethodId &&
      order.receipt
    )
  const invalidItems = items.some((item) => !item.product_id && !item.bundle_id)
  const invalidShipping = Boolean(shippingCarrier.trim()) && (
    shippingPrice === '' ||
    !Number.isFinite(Number(shippingPrice)) ||
    Number(shippingPrice) < 0
  )

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Dialog open={editOpen} onOpenChange={openEditDialog}>
        <DialogTrigger asChild>
          <Button type="button" variant="outline" size="sm" className="gap-1.5">
            <Pencil className="size-3.5" />
            Edit order
          </Button>
        </DialogTrigger>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit pending order</DialogTitle>
            <DialogDescription>
              Changes are available only while this order is pending. Prices and stock are recalculated by the store.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={submitEdit} className="space-y-5">
            <section className="space-y-3">
              <h3 className="text-sm font-semibold">Items</h3>
              {items.map((item) => (
                <div key={item.key} className="flex items-center gap-3 rounded-lg border p-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.bundle_id ? 'Bundle' : 'Product'}
                    </p>
                  </div>
                  <Input
                    type="number"
                    min="1"
                    step="1"
                    aria-label={`Quantity for ${item.name}`}
                    className="w-20"
                    value={item.quantity}
                    onChange={(event) => {
                      const quantity = Math.max(1, Number(event.target.value) || 1)
                      setItems((current) =>
                        current.map((currentItem) =>
                          currentItem.key === item.key
                            ? { ...currentItem, quantity }
                            : currentItem,
                        ),
                      )
                    }}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    disabled={items.length <= 1}
                    aria-label={`Remove ${item.name} from order`}
                    onClick={() =>
                      setItems((current) => current.filter((currentItem) => currentItem.key !== item.key))
                    }
                  >
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </div>
              ))}
              {items.length === 0 && (
                <p className="text-sm text-destructive">
                  This order has no editable items. Contact the store for help.
                </p>
              )}
              {invalidItems && (
                <p className="text-xs text-destructive">
                  Product or bundle IDs are missing for one or more order items.
                </p>
              )}
            </section>

            <div className="space-y-1.5">
              <label htmlFor="edit-order-address" className="text-sm font-medium">
                Delivery address
              </label>
              <Select
                id="edit-order-address"
                value={addressId}
                onChange={(event) => setAddressId(event.target.value)}
              >
                <option value="">Keep current address</option>
                {addresses.map((address) => (
                  <option key={address.id} value={address.id}>
                    {[address.city?.name, address.zone?.name, address.address]
                      .filter(Boolean)
                      .join(' — ')}
                  </option>
                ))}
              </Select>
              {addressesQuery.isLoading && (
                <p className="text-xs text-muted-foreground">Loading saved addresses...</p>
              )}
            </div>

            <section className="space-y-3">
              <h3 className="text-sm font-semibold">Shipping</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="edit-order-shipping" className="text-sm font-medium">
                    Carrier
                  </label>
                  <Input
                    id="edit-order-shipping"
                    value={shippingCarrier}
                    onChange={(event) => setShippingCarrier(event.target.value)}
                    placeholder="Leave blank to remove shipping"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="edit-order-shipping-price" className="text-sm font-medium">
                    Shipping price
                  </label>
                  <Input
                    id="edit-order-shipping-price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={shippingPrice}
                    onChange={(event) => setShippingPrice(event.target.value)}
                    disabled={!shippingCarrier.trim()}
                  />
                </div>
              </div>
              {invalidShipping && (
                <p className="text-xs text-destructive">
                  Enter a valid shipping price when a carrier is selected.
                </p>
              )}
            </section>

            <section className="space-y-3">
              <h3 className="text-sm font-semibold">Payment</h3>
              <div className="space-y-1.5">
                <label htmlFor="edit-order-payment" className="text-sm font-medium">
                  Payment method
                </label>
                <Select
                  id="edit-order-payment"
                  value={paymentChoice}
                  onChange={(event) => {
                    setPaymentChoice(event.target.value)
                    setReceiptFile(null)
                  }}
                >
                  <option value="keep">
                    Keep current ({order.payment_method_details?.name || order.payment_method || 'Unknown'})
                  </option>
                  <option value="cash">Cash on delivery</option>
                  {manualPaymentMethods.map((method) => (
                    <option key={method.id} value={`manual:${method.id}`}>
                      {method.name}
                    </option>
                  ))}
                </Select>
                <p className="text-xs text-muted-foreground">
                  Online payment gateways cannot be selected when editing an order.
                </p>
              </div>

              {selectedManualMethodId && (
                <div className="space-y-1.5">
                  <label htmlFor="edit-order-receipt" className="text-sm font-medium">
                    Payment receipt {selectedManualMethodNeedsReceipt ? '*' : '(optional)'}
                  </label>
                  <Input
                    id="edit-order-receipt"
                    type="file"
                    accept="image/*"
                    onChange={(event) => setReceiptFile(event.target.files?.[0] || null)}
                  />
                  {selectedManualMethodNeedsReceipt && !receiptFile && (
                    <p className="text-xs text-muted-foreground">
                      Upload a receipt for this payment method before saving.
                    </p>
                  )}
                </div>
              )}
            </section>

            <DialogFooter>
              <Button
                type="submit"
                disabled={
                  updateOrderMutation.isPending ||
                  items.length === 0 ||
                  invalidItems ||
                  invalidShipping ||
                  (selectedManualMethodNeedsReceipt && !receiptFile)
                }
              >
                {updateOrderMutation.isPending ? 'Saving changes...' : 'Save order changes'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={cancelOpen}
        onOpenChange={(open) => {
          setCancelOpen(open)
          if (!open) setCancelReason('')
        }}
      >
        <DialogTrigger asChild>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-1.5 text-destructive hover:text-destructive"
          >
            <Ban className="size-3.5" />
            Cancel order
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel order #{order.order_number}</DialogTitle>
            <DialogDescription>
              This will cancel the pending order and release its reserved stock. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submitCancel} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="cancel-order-reason" className="text-sm font-medium">
                Reason (optional)
              </label>
              <Textarea
                id="cancel-order-reason"
                value={cancelReason}
                onChange={(event) => setCancelReason(event.target.value)}
                placeholder="Tell us why you are canceling"
              />
            </div>
            <DialogFooter>
              <Button
                type="submit"
                variant="destructive"
                disabled={cancelOrderMutation.isPending}
              >
                {cancelOrderMutation.isPending ? 'Canceling...' : 'Confirm cancellation'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
