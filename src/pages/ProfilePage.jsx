import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Camera, CircleUserRound, LoaderCircle, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'
import { useGet, useMutation } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { useAuthStore } from '@/stores/useAuthStore'

export function ProfilePage() {
  const token = useAuthStore((state) => state.token)
  const profileQuery = useGet({
    queryKey: ['customer-profile'],
    url: ENDPOINTS.profile.get,
    enabled: Boolean(token),
  })

  const profile = profileQuery.data?.customer || profileQuery.data?.data?.customer

  if (!token) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-dashed py-16 text-center">
        <CircleUserRound className="mx-auto mb-3 size-8 text-muted-foreground" />
        <h1 className="text-xl font-semibold">Sign in to manage your profile</h1>
        <Button asChild className="mt-5">
          <Link to="/login">Sign in</Link>
        </Button>
      </div>
    )
  }

  if (profileQuery.isLoading) {
    return <Skeleton className="mx-auto h-96 max-w-2xl rounded-2xl" />
  }

  if (profileQuery.isError) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-dashed py-16 text-center">
        <h1 className="text-xl font-semibold">Couldn&apos;t load your profile</h1>
        <Button variant="outline" className="mt-5" onClick={() => profileQuery.refetch()}>
          Try again
        </Button>
      </div>
    )
  }

  return profile
    ? <ProfileForm key={profile.id} profile={profile} token={token} />
    : (
      <div className="mx-auto max-w-lg rounded-2xl border border-dashed py-16 text-center">
        <h1 className="text-xl font-semibold">Profile data is unavailable</h1>
      </div>
    )
}

function ProfileForm({ profile, token }) {
  const setAuth = useAuthStore((state) => state.setAuth)
  const [form, setForm] = useState({
    name: profile.name || '',
    phone: profile.phone || '',
    email: profile.email || '',
    password: '',
  })
  const [imageFile, setImageFile] = useState(null)
  const [imageUrl, setImageUrl] = useState('')
  const [removeImage, setRemoveImage] = useState(false)

  const updateProfile = useMutation({
    url: ENDPOINTS.profile.update,
    method: 'put',
    invalidateKeys: [['customer-profile']],
    successMessage: 'Profile updated successfully',
    onSuccess: (data) => {
      const updatedCustomer = data?.customer || data?.data?.customer
      if (updatedCustomer) {
        setAuth({ customer: updatedCustomer, token })
      }
    },
  })

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      toast.error('Name, phone, and email are required')
      return
    }

    const values = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
    }
    if (form.password.trim()) values.password = form.password

    if (imageFile) {
      const body = new FormData()
      Object.entries(values).forEach(([key, value]) => body.append(key, value))
      body.append('image', imageFile)
      updateProfile.mutate(body)
      return
    }

    if (imageUrl.trim()) values.image = imageUrl.trim()
    else if (removeImage) values.image = null
    updateProfile.mutate(values)
  }

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        <CardTitle>My Profile</CardTitle>
        <CardDescription>Update your contact details, password, and profile photo.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          {profile?.image && !removeImage && !imageFile && (
            <div className="flex items-center gap-4">
              <img
                src={profile.image}
                alt=""
                className="size-20 rounded-full border object-cover"
              />
              <Button
                type="button"
                variant="outline"
                className="gap-2"
                onClick={() => {
                  setRemoveImage(true)
                  setImageUrl('')
                }}
              >
                <Trash2 className="size-4" />
                Remove photo
              </Button>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="profile-name">Name</Label>
              <Input
                id="profile-name"
                value={form.name}
                onChange={(event) => updateField('name', event.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="profile-phone">Phone</Label>
              <Input
                id="profile-phone"
                type="tel"
                value={form.phone}
                onChange={(event) => updateField('phone', event.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="profile-email">Email</Label>
              <Input
                id="profile-email"
                type="email"
                value={form.email}
                onChange={(event) => updateField('email', event.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="profile-password">New password (optional)</Label>
              <Input
                id="profile-password"
                type="password"
                minLength={6}
                value={form.password}
                onChange={(event) => updateField('password', event.target.value)}
                autoComplete="new-password"
              />
              <p className="text-xs text-muted-foreground">
                Leave blank to keep your current password.
              </p>
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="profile-image">New photo (optional)</Label>
              <Input
                id="profile-image"
                type="file"
                accept="image/*"
                onChange={(event) => {
                  setImageFile(event.target.files?.[0] || null)
                  setRemoveImage(false)
                  setImageUrl('')
                }}
              />
              <Label htmlFor="profile-image-url">Or photo URL</Label>
              <Input
                id="profile-image-url"
                type="url"
                placeholder="https://example.com/photo.jpg"
                value={imageUrl}
                onChange={(event) => {
                  setImageUrl(event.target.value)
                  setImageFile(null)
                  setRemoveImage(false)
                }}
              />
              {removeImage && (
                <p className="text-xs text-muted-foreground">Your current photo will be removed.</p>
              )}
            </div>
          </div>

          <Button type="submit" disabled={updateProfile.isPending} className="gap-2">
            {updateProfile.isPending ? (
              <LoaderCircle className="size-4 animate-spin" />
            ) : (
              <Camera className="size-4" />
            )}
            Save changes
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
