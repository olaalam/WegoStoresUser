import { zodResolver } from '@hookform/resolvers/zod'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { ExternalLink, MapPin, Pencil, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import MapComponent from '@/components/Maps/MapComponent'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { useGet, useMutation } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { addressSchema } from '@/schemas/checkoutSchema'
import { useAuthStore } from '@/stores/useAuthStore'

export function AddressesPage() {
  const token = useAuthStore((state) => state.token)
  const [editingId, setEditingId] = useState(null)

  const { data: addressesRes, isLoading } = useGet({
    queryKey: ['addresses'],
    url: ENDPOINTS.addresses.list,
    enabled: Boolean(token),
  })

  const { data: citiesRes } = useGet({
    queryKey: ['lookups', 'cities'],
    url: ENDPOINTS.lookups.cities,
    includeLangParam: false,
    acceptLanguageHeader: true,
  })

  const form = useForm({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      city_id: '',
      zone_id: '',
      address: '',
      building_num: '',
      floor: '',
      street: '',
      additional_data: '',
      lat: 30.0444,
      lng: 31.2357,
    },
  })

  const {
    register,
    watch,
    reset,
    handleSubmit,
    formState: { errors },
  } = form

  const selectedCityId = watch('city_id')
  const selectedLat = watch('lat')
  const selectedLng = watch('lng')
  const selectedLocation = useMemo(
    () => ({
      lat: Number(selectedLat) || 30.0444,
      lng: Number(selectedLng) || 31.2357,
    }),
    [selectedLat, selectedLng],
  )

  const { data: zonesRes } = useGet({
    queryKey: ['lookups', 'zones', selectedCityId],
    url: ENDPOINTS.lookups.zones,
    params: selectedCityId ? { city_id: selectedCityId } : undefined,
    includeLangParam: false,
    acceptLanguageHeader: true,
    enabled: Boolean(selectedCityId),
  })

  const createAddress = useMutation({
    url: ENDPOINTS.addresses.create,
    method: 'post',
    invalidateKeys: [['addresses']],
    successMessage: 'Address added successfully',
    onSuccess: () => reset(),
  })

  const updateAddress = useMutation({
    url: ({ id }) => ENDPOINTS.addresses.update(id),
    method: 'put',
    invalidateKeys: [['addresses']],
    successMessage: 'Address updated successfully',
    transformPayload: ({ id: _id, ...body }) => body,
    onSuccess: () => {
      setEditingId(null)
      reset()
    },
  })

  const deleteAddress = useMutation({
    url: (id) => ENDPOINTS.addresses.delete(id),
    method: 'delete',
    invalidateKeys: [['addresses']],
    successMessage: 'Address deleted',
  })

  if (!token) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-dashed py-16 text-center">
        <MapPin className="mx-auto mb-3 size-8 text-muted-foreground" />
        <h1 className="text-xl font-semibold">Sign in to manage saved addresses</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Customer addresses require authentication (`Authorization: Bearer token`).
        </p>
        <Button asChild className="mt-4">
          <Link to="/login">Sign In</Link>
        </Button>
      </div>
    )
  }

  const addresses = addressesRes?.addresses || []
  const cities = citiesRes?.cities || []
  const zones = (zonesRes?.zones || []).filter(
    (z) => !z.city_id || z.city_id === selectedCityId,
  )

  const handleEdit = (addr) => {
    setEditingId(addr.id)
    reset({
      city_id: addr.city?.id || '',
      zone_id: addr.zone?.id || '',
      address: addr.address || '',
      building_num: addr.building_num || '',
      floor: addr.floor || '',
      street: addr.street || '',
      additional_data: addr.additional_data || '',
      lat: addr.lat ? Number(addr.lat) : 30.0444,
      lng: addr.lng ? Number(addr.lng) : 31.2357,
    })
  }

  const onSubmit = (values) => {
    if (editingId) {
      updateAddress.mutate({ id: editingId, ...values })
      return
    }
    createAddress.mutate(values)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="space-y-4 lg:col-span-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Saved Addresses</h1>
          <p className="text-sm text-muted-foreground">
            Manage delivery addresses via /api/user/addresses
          </p>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-32 rounded-xl" />
            <Skeleton className="h-32 rounded-xl" />
          </div>
        ) : addresses.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-sm text-muted-foreground">
              No saved addresses yet. Add one using the form.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {addresses.map((addr) => (
              <Card key={addr.id}>
                <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-start">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex flex-wrap items-center gap-2">
                      {addr.city?.name && <Badge variant="secondary">{addr.city.name}</Badge>}
                      {addr.zone?.name && <Badge variant="outline">{addr.zone.name}</Badge>}
                    </div>
                    <p className="font-medium">{addr.address}</p>
                    <p className="text-xs text-muted-foreground">
                      Street: {addr.street || '-'} • Building: {addr.building_num || '-'} • Floor:{' '}
                      {addr.floor || '-'}
                    </p>
                    {addr.additional_data && (
                      <p className="text-xs text-muted-foreground">{addr.additional_data}</p>
                    )}
                    {addr.map_url && (
                      <a
                        href={addr.map_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                      >
                        View on Google Maps <ExternalLink className="size-3" />
                      </a>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => handleEdit(addr)}
                      aria-label="Edit address"
                    >
                      <Pencil className="size-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="outline"
                      disabled={deleteAddress.isPending}
                      onClick={() => deleteAddress.mutate(addr.id)}
                      aria-label="Delete address"
                    >
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Card className="h-fit lg:col-span-2">
        <CardHeader>
          <CardTitle>{editingId ? 'Edit Address' : 'Add New Address'}</CardTitle>
          <CardDescription>
            Cities and zones load from /api/user/lookups/cities and /lookups/zones.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-3">
            <div className="space-y-1">
              <Label htmlFor="city_id">City</Label>
              <Select id="city_id" {...register('city_id')}>
                <option value="">Select city...</option>
                {cities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
              {errors.city_id && (
                <p className="text-xs text-destructive">{errors.city_id.message}</p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="zone_id">Zone</Label>
              <Select id="zone_id" {...register('zone_id')} disabled={!selectedCityId}>
                <option value="">Select zone...</option>
                {zones.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name}
                  </option>
                ))}
              </Select>
              {errors.zone_id && (
                <p className="text-xs text-destructive">{errors.zone_id.message}</p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="address">Address</Label>
              <MapComponent selectedLocation={selectedLocation} form={form} />
              {errors.address && (
                <p className="text-xs text-destructive">{errors.address.message}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="street">Street</Label>
                <Input id="street" {...register('street')} placeholder="Abbas El Akkad" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="building_num">Building</Label>
                <Input id="building_num" {...register('building_num')} placeholder="14" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="floor">Floor</Label>
                <Input id="floor" {...register('floor')} placeholder="3" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="additional_data">Notes</Label>
                <Input id="additional_data" {...register('additional_data')} placeholder="Near mall" />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                type="submit"
                className="flex-1 gap-1.5"
                disabled={createAddress.isPending || updateAddress.isPending}
              >
                <Plus className="size-4" />
                {editingId ? 'Save Changes' : 'Add Address'}
              </Button>
              {editingId && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setEditingId(null)
                    reset()
                  }}
                >
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
