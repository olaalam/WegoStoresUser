import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useMutation } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { signupSchema } from '@/schemas/checkoutSchema'
import { useAuthStore } from '@/stores/useAuthStore'
import { resolveAuthResponse } from '@/lib/auth'

export function SignupPage() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)
  const [imageFile, setImageFile] = useState(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      phone: '',
      whats_app: '',
      email: '',
      password: '',
    },
  })

  const signupMutation = useMutation({
    url: ENDPOINTS.auth.signup,
    method: 'post',
    invalidateKeys: [['cart'], ['addresses']],
    successMessage: 'Account created successfully!',
    onSuccess: (data, variables) => {
      const auth = resolveAuthResponse(data)
      setAuth({
        customer: auth.customer || {
          name: variables.name,
          phone: variables.phone,
          whats_app: variables.whats_app,
          email: variables.email,
        },
        token: auth.token,
      })
      navigate('/')
    },
  })

  const onSubmit = (values) => {
    if (imageFile) {
      const formData = new FormData()
      formData.append('name', values.name)
      formData.append('phone', values.phone)
      if (values.whats_app?.trim()) formData.append('whats_app', values.whats_app.trim())
      formData.append('email', values.email)
      formData.append('password', values.password)
      formData.append('image', imageFile)
      signupMutation.mutate(formData)
      return
    }
    const payload = { ...values }
    if (!payload.whats_app?.trim()) {
      delete payload.whats_app
    } else {
      payload.whats_app = payload.whats_app.trim()
    }
    signupMutation.mutate(payload)
  }

  return (
    <div className="mx-auto max-w-md py-10">
      <Card>
        <CardHeader>
          <CardTitle>Create Customer Account</CardTitle>
          <CardDescription>
            Register via POST /api/user/auth/signup (supports optional profile photo).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" {...register('name')} placeholder="Ahmed Ali" />
              {errors.name && (
                <p className="text-xs text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" {...register('phone')} placeholder="+201012345678" />
              {errors.phone && (
                <p className="text-xs text-destructive">{errors.phone.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="whats_app">WhatsApp (optional)</Label>
              <Input id="whats_app" type="tel" {...register('whats_app')} placeholder="+201012345678" />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register('email')} placeholder="ahmed@example.com" />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" {...register('password')} placeholder="••••••••" />
              {errors.password && (
                <p className="text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="image">Profile Photo (optional)</Label>
              <Input
                id="image"
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
              />
            </div>

            <Button type="submit" className="w-full" disabled={signupMutation.isPending}>
              {signupMutation.isPending ? 'Creating account...' : 'Sign Up'}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center border-t pt-4 text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link to="/login" className="ml-1 font-medium text-primary hover:underline">
            Sign in
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
}
