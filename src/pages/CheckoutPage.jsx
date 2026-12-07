import { useState } from 'react'
import { UploadCloud } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { useCart, useGet, useMutation, useSiteConfig } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { formatPrice } from '@/lib/formatters'
import { useAuthStore } from '@/stores/useAuthStore'
import { useCartStore } from '@/stores/useCartStore'

export function CheckoutPage() {
  const navigate = useNavigate()
  const token = useAuthStore((state) => state.token)
  const customer = useAuthStore((state) => state.customer)
  const clearLocalCart = useCartStore((state) => state.clearCart)
  const { orderCart, items, uniqueKey, refreshCart } = useCart()

  // Payment state: 'cash' or a dynamic payment_method UUID
  const [selectedPaymentOption, setSelectedPaymentOption] = useState('cash')
  const [receiptFile, setReceiptFile] = useState(null)
  const [walletPhone, setWalletPhone] = useState('')

  // Shipping state (matches backend field names: shiping, shiping_price)
  const [shipingOption, setShipingOption] = useState('standard')

  // Auth customer address selection
  const [selectedAddressId, setSelectedAddressId] = useState('')

  // Guest fields
  const [guestForm, setGuestForm] = useState({
    customer_name: '',
    customer_phone: '',
    customer_whats_app: '',
    city_id: '',
    zone_id: '',
    building_num: '',
    floor: '',
    address: '',
    street: '',
    additional_data: '',
    lat: 30.0561,
    lng: 31.3412,
  })

  const { data: paymentMethodsRes } = useGet({
    queryKey: ['payment-methods'],
    url: ENDPOINTS.storefront.paymentMethods,
  })

  const { data: addressesRes } = useGet({
    queryKey: ['addresses'],
    url: ENDPOINTS.addresses.list,
    enabled: Boolean(token),
  })

  const { data: citiesRes } = useGet({
    queryKey: ['cities'],
    url: ENDPOINTS.storefront.cities,
    enabled: !token,
  })

  const { data: zonesRes } = useGet({
    queryKey: ['zones', guestForm.city_id],
    url: ENDPOINTS.storefront.zones,
    params: guestForm.city_id ? { city_id: guestForm.city_id } : undefined,
    enabled: !token && Boolean(guestForm.city_id),
  })

  const { data: siteConfig } = useSiteConfig()
  const currency = siteConfig.currency
  const paymentMethods = paymentMethodsRes?.payment_methods || []
  const autoPaymentMethods = paymentMethodsRes?.auto_payment_methods || []
  const savedAddresses = addressesRes?.addresses || []
  const cities = citiesRes?.cities || []
  const zones = (zonesRes?.zones || []).filter(
    (z) => !z.city_id || z.city_id === guestForm.city_id,
  )

  const selectedDynamicMethod = paymentMethods.find(
    (pm) => String(pm.id) === String(selectedPaymentOption),
  )
  const selectedAutoMethod = autoPaymentMethods.find(
    (pm) => pm.default_name === selectedPaymentOption,
  )

  const shipingPrice = shipingOption === 'standard' ? 50 : 0
  const cartFinalPrice = Number(orderCart?.final_price ?? 0)
  const grandTotal = Number((cartFinalPrice + shipingPrice).toFixed(2))

  const checkoutMutation = useMutation({
    url: ENDPOINTS.checkout.submit,
    method: 'post',
    invalidateKeys: [['cart'], ['orders']],
    successMessage: 'Order placed successfully!',
    showErrorToast: false,
    onError: async (error) => {
      const status = error?.response?.status
      const message = error?.normalizedMessage || error?.response?.data?.message
      if (status === 400 && message) {
        toast.error(message)
        await refreshCart()
        return
      }
      toast.error(message || 'Unable to place order')
    },
    onSuccess: (data) => {
      clearLocalCart()
      if (data?.payment_url) {
        window.location.assign(data.payment_url)
        return
      }
      const orderId = data?.order?.id
      if (!orderId) {
        toast.error('Order was created but no order ID was returned')
        return
      }
      navigate(`/order-tracking/${encodeURIComponent(orderId)}`)
    },
  })

  const updateGuestField = (field, value) => {
    setGuestForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === 'city_id' ? { zone_id: '' } : {}),
    }))
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault()

    if (items.length === 0) {
      toast.error('Your cart is empty')
      return
    }

    if (selectedDynamicMethod && !receiptFile) {
      toast.error('Please upload your payment receipt image')
      return
    }

    if (token && !selectedAddressId && savedAddresses.length > 0) {
      toast.error('Please select a delivery address')
      return
    }

    if (token && savedAddresses.length === 0) {
      toast.error('Please add a delivery address first')
      return
    }

    if (!token) {
      const required = [
        'customer_name',
        'customer_phone',
        'city_id',
        'zone_id',
        'building_num',
        'floor',
        'address',
        'street',
      ]
      const missing = required.find((key) => !String(guestForm[key] || '').trim())
      if (missing) {
        toast.error(`Please fill in ${missing.replace('_', ' ')}`)
        return
      }
    }

    const guestAddressObj = {
      city_id: guestForm.city_id,
      zone_id: guestForm.zone_id,
      building_num: guestForm.building_num,
      floor: guestForm.floor,
      address: guestForm.address,
      street: guestForm.street,
      lat: Number(guestForm.lat || 30.0561),
      lng: Number(guestForm.lng || 31.3412),
      ...(guestForm.additional_data ? { additional_data: guestForm.additional_data } : {}),
    }

    if (selectedDynamicMethod) {
      const formData = new FormData()
      formData.append('payment_method', selectedDynamicMethod.name)
      formData.append('payment_method_id', selectedDynamicMethod.id)
      formData.append('receipt', receiptFile)

      if (shipingOption !== 'pickup') {
        formData.append('shiping', shipingOption)
        formData.append('shiping_price', String(shipingPrice))
      }

      if (token) {
        formData.append('address_id', selectedAddressId)
      } else {
        formData.append('unique_key', uniqueKey)
        formData.append('customer_name', guestForm.customer_name)
        formData.append('customer_phone', guestForm.customer_phone)
        if (guestForm.customer_whats_app.trim()) {
          formData.append('customer_whats_app', guestForm.customer_whats_app.trim())
        }
        formData.append('address', JSON.stringify(guestAddressObj))
      }

      checkoutMutation.mutate(formData)
      return
    }

    if (selectedAutoMethod) {
      const autoPayload = {
        payment_method: selectedAutoMethod.default_name,
        ...(selectedAutoMethod.default_name === 'paymob_wallet' && walletPhone
          ? { wallet_phone: walletPhone }
          : {}),
        ...(shipingOption !== 'pickup'
          ? { shiping: shipingOption, shiping_price: shipingPrice }
          : { shiping: false }),
        ...(token
          ? { address_id: selectedAddressId }
          : {
              unique_key: uniqueKey,
              customer_name: guestForm.customer_name,
              customer_phone: guestForm.customer_phone,
              ...(guestForm.customer_whats_app.trim()
                ? { customer_whats_app: guestForm.customer_whats_app.trim() }
                : {}),
              address: guestAddressObj,
            }),
      }

      checkoutMutation.mutate(autoPayload)
      return
    }

    const jsonPayload = {
      payment_method: 'cash',
      ...(shipingOption !== 'pickup'
        ? { shiping: shipingOption, shiping_price: shipingPrice }
        : { shiping: false }),
      ...(token
        ? { address_id: selectedAddressId }
        : {
            unique_key: uniqueKey,
            customer_name: guestForm.customer_name,
            customer_phone: guestForm.customer_phone,
            ...(guestForm.customer_whats_app.trim()
              ? { customer_whats_app: guestForm.customer_whats_app.trim() }
              : {}),
            address: guestAddressObj,
          }),
    }

    checkoutMutation.mutate(jsonPayload)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle>Checkout</CardTitle>
              <CardDescription>
                {token
                  ? `Signed in as ${customer?.name || customer?.email}`
                  : 'Guest checkout mode (using session unique_key)'}
              </CardDescription>
            </div>
            <Badge variant="outline">{token ? 'Customer' : 'Guest'}</Badge>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handlePlaceOrder} className="space-y-6">
            {token ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Select Delivery Address</Label>
                  <Button variant="link" size="sm" asChild className="h-auto p-0">
                    <Link to="/addresses">+ Manage Addresses</Link>
                  </Button>
                </div>

                {savedAddresses.length === 0 ? (
                  <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                    No saved addresses found.{' '}
                    <Link to="/addresses" className="font-medium text-primary underline">
                      Add an address
                    </Link>{' '}
                    before placing your order.
                  </div>
                ) : (
                  <div className="grid gap-2">
                    {savedAddresses.map((addr) => (
                      <label
                        key={addr.id}
                        className="flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm hover:bg-muted/40"
                      >
                        <input
                          type="radio"
                          name="address_id"
                          value={addr.id}
                          checked={selectedAddressId === addr.id}
                          onChange={() => setSelectedAddressId(addr.id)}
                          className="mt-1"
                        />
                        <div>
                          <p className="font-medium">
                            {addr.city?.name} — {addr.zone?.name}
                          </p>
                          <p className="text-xs text-muted-foreground">{addr.address}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="customer_name">Full Name *</Label>
                  <Input
                    id="customer_name"
                    value={guestForm.customer_name}
                    onChange={(e) => updateGuestField('customer_name', e.target.value)}
                    placeholder="rerestore Ali"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="customer_phone">Phone *</Label>
                  <Input
                    id="customer_phone"
                    value={guestForm.customer_phone}
                    onChange={(e) => updateGuestField('customer_phone', e.target.value)}
                    placeholder="+201012345678"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="customer_whats_app">WhatsApp (optional)</Label>
                  <Input
                    id="customer_whats_app"
                    type="tel"
                    value={guestForm.customer_whats_app}
                    onChange={(e) => updateGuestField('customer_whats_app', e.target.value)}
                    placeholder="+201012345678"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="city_id">City *</Label>
                  <Select
                    id="city_id"
                    value={guestForm.city_id}
                    onChange={(e) => updateGuestField('city_id', e.target.value)}
                  >
                    <option value="">Select city...</option>
                    {cities.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="zone_id">Zone *</Label>
                  <Select
                    id="zone_id"
                    value={guestForm.zone_id}
                    disabled={!guestForm.city_id}
                    onChange={(e) => updateGuestField('zone_id', e.target.value)}
                  >
                    <option value="">Select zone...</option>
                    {zones.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.name}
                      </option>
                    ))}
                  </Select>
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="address">Address *</Label>
                  <Input
                    id="address"
                    value={guestForm.address}
                    onChange={(e) => updateGuestField('address', e.target.value)}
                    placeholder="14 Abbas El Akkad St"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="street">Street *</Label>
                  <Input
                    id="street"
                    value={guestForm.street}
                    onChange={(e) => updateGuestField('street', e.target.value)}
                    placeholder="Abbas El Akkad"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="building_num">Building *</Label>
                    <Input
                      id="building_num"
                      value={guestForm.building_num}
                      onChange={(e) => updateGuestField('building_num', e.target.value)}
                      placeholder="14"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="floor">Floor *</Label>
                    <Input
                      id="floor"
                      value={guestForm.floor}
                      onChange={(e) => updateGuestField('floor', e.target.value)}
                      placeholder="3"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="additional_data">Additional Landmarks (optional)</Label>
                  <Input
                    id="additional_data"
                    value={guestForm.additional_data}
                    onChange={(e) => updateGuestField('additional_data', e.target.value)}
                    placeholder="Near City Stars Mall"
                  />
                </div>
              </div>
            )}

            <Separator />

            <div className="space-y-2">
              <Label>Delivery / Shipping</Label>
              <div className="grid gap-2 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center justify-between rounded-lg border p-3 text-sm hover:bg-muted/40">
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="shiping"
                      value="standard"
                      checked={shipingOption === 'standard'}
                      onChange={() => setShipingOption('standard')}
                    />
                    Standard Courier
                  </span>
                  <span className="font-medium">{formatPrice(50, currency)}</span>
                </label>

                <label className="flex cursor-pointer items-center justify-between rounded-lg border p-3 text-sm hover:bg-muted/40">
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="shiping"
                      value="pickup"
                      checked={shipingOption === 'pickup'}
                      onChange={() => setShipingOption('pickup')}
                    />
                    Store Pickup
                  </span>
                  <span className="font-medium">Free</span>
                </label>
              </div>
            </div>

            <div className="space-y-3">
              <Label>Payment Method</Label>
              <div className="grid gap-2 sm:grid-cols-2">
                <label className="flex cursor-pointer flex-col gap-1 rounded-lg border p-3 text-sm hover:bg-muted/40">
                  <span className="flex items-center gap-2 font-medium">
                    <input
                      type="radio"
                      name="payment_method"
                      value="cash"
                      checked={selectedPaymentOption === 'cash'}
                      onChange={() => {
                        setSelectedPaymentOption('cash')
                        setReceiptFile(null)
                        setWalletPhone('')
                      }}
                    />
                    Cash on Delivery
                  </span>
                  <span className="text-xs text-muted-foreground">Pay when your order arrives</span>
                </label>

                {paymentMethods.map((pm) => (
                  <label
                    key={pm.id}
                    className="flex cursor-pointer flex-col gap-1 rounded-lg border p-3 text-sm hover:bg-muted/40"
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <input
                        type="radio"
                        name="payment_method"
                        value={pm.id}
                        checked={String(selectedPaymentOption) === String(pm.id)}
                        onChange={() => setSelectedPaymentOption(pm.id)}
                      />
                      {pm.icon && <img src={pm.icon} alt={pm.name} className="size-4 object-contain" />}
                      {pm.name}
                    </span>
                    {pm.description && (
                      <span className="text-xs text-muted-foreground">{pm.description}</span>
                    )}
                  </label>
                ))}

                {autoPaymentMethods.map((pm) => (
                  <label
                    key={pm.default_name}
                    className="flex cursor-pointer flex-col gap-1 rounded-lg border p-3 text-sm hover:bg-muted/40"
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <input
                        type="radio"
                        name="payment_method"
                        value={pm.default_name}
                        checked={selectedPaymentOption === pm.default_name}
                        onChange={() => {
                          setSelectedPaymentOption(pm.default_name)
                          setReceiptFile(null)
                        }}
                      />
                      {pm.logo && (
                        <img
                          src={pm.logo}
                          alt={pm.name}
                          className="size-5 object-contain"
                        />
                      )}
                      {pm.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Online payment
                    </span>
                  </label>
                ))}
              </div>

              {selectedAutoMethod?.default_name === 'paymob_wallet' && (
                <div className="space-y-1.5 rounded-xl border border-dashed bg-muted/30 p-4">
                  <Label htmlFor="wallet_phone">Wallet Phone (optional)</Label>
                  <Input
                    id="wallet_phone"
                    value={walletPhone}
                    onChange={(event) => setWalletPhone(event.target.value)}
                    placeholder="01012345678"
                  />
                  <p className="text-xs text-muted-foreground">
                    If empty, the customer phone is used automatically.
                  </p>
                </div>
              )}

              {selectedDynamicMethod && (
                <div className="space-y-2 rounded-xl border border-dashed bg-muted/30 p-4">
                  <Label htmlFor="receipt" className="flex items-center gap-2">
                    <UploadCloud className="size-4 text-primary" />
                    Upload Payment Receipt * (required for {selectedDynamicMethod.name})
                  </Label>
                  <Input
                    id="receipt"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setReceiptFile(e.target.files?.[0] || null)}
                  />
                  {receiptFile && (
                    <p className="text-xs text-emerald-600 dark:text-emerald-400">
                      Attached: {receiptFile.name}
                    </p>
                  )}
                </div>
              )}
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={checkoutMutation.isPending || items.length === 0}
            >
              {checkoutMutation.isPending
                ? 'Placing order...'
                : `Confirm & Place Order (${formatPrice(grandTotal, currency)})`}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle>Order Summary ({items.length})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between gap-2">
              <span className="line-clamp-1 text-muted-foreground">
                {item.quantity}x {item.name}
              </span>
              <span className="font-medium">{formatPrice(item.final_price, currency)}</span>
            </div>
          ))}
          <Separator />
          <div className="flex justify-between">
            <span className="text-muted-foreground">Price</span>
            <span>{formatPrice(orderCart?.price ?? 0, currency)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Tax</span>
            <span>{formatPrice(orderCart?.tax ?? 0, currency)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Discount</span>
            <span className="text-emerald-600 dark:text-emerald-400">
              -{formatPrice(orderCart?.discount ?? 0, currency)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>
            <span>{shipingPrice === 0 ? 'Free' : formatPrice(shipingPrice, currency)}</span>
          </div>
          <Separator />
          <div className="flex justify-between text-base font-bold">
            <span>Final Price</span>
            <span>{formatPrice(grandTotal, currency)}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
