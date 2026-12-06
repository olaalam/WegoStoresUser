import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useMutation } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { loginSchema } from '@/schemas/checkoutSchema'
import { useAuthStore } from '@/stores/useAuthStore'
import { resolveAuthResponse } from '@/lib/auth'

export function LoginPage() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const loginMutation = useMutation({
    url: ENDPOINTS.auth.login,
    method: 'post',
    invalidateKeys: [['cart'], ['addresses']],
    successMessage: 'Signed in successfully',
    onSuccess: (data, variables) => {
      const auth = resolveAuthResponse(data)
      setAuth({
        customer: auth.customer || { name: variables.email, email: variables.email },
        token: auth.token,
      })
      navigate('/')
    },
  })

  return (
    <div className="mx-auto max-w-md py-10">
      <Card>
        <CardHeader>
          <CardTitle>Sign in to your account</CardTitle>
          <CardDescription>
            Sign in using your customer email and password (POST /api/user/auth/login).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit((values) => loginMutation.mutate(values))}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                placeholder="ahmed@example.com"
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                {...register('password')}
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={loginMutation.isPending}>
              {loginMutation.isPending ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center border-t pt-4 text-sm text-muted-foreground">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="ml-1 font-medium text-primary hover:underline">
            Create account
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
}
