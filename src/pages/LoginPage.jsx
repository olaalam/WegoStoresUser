import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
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
  const [showPassword, setShowPassword] = useState(false)
  const [recoveryStep, setRecoveryStep] = useState('login')
  const [recoveryEmail, setRecoveryEmail] = useState('')
  const [verificationCode, setVerificationCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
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

  const forgotPasswordMutation = useMutation({
    url: ENDPOINTS.auth.forgotPassword,
    successMessage: 'If your email is registered, a verification code has been sent.',
    onSuccess: () => setRecoveryStep('verify'),
  })

  const verifyCodeMutation = useMutation({
    url: ENDPOINTS.auth.verifyCode,
    successMessage: 'Verification code confirmed',
    onSuccess: () => setRecoveryStep('reset'),
  })

  const resetPasswordMutation = useMutation({
    url: ENDPOINTS.auth.resetPassword,
    successMessage: 'Password reset successfully. Please sign in.',
    onSuccess: () => {
      setValue('email', recoveryEmail)
      setRecoveryStep('login')
      setVerificationCode('')
      setNewPassword('')
      setConfirmPassword('')
      setPasswordError('')
    },
  })

  const handleResetPassword = (event) => {
    event.preventDefault()
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match')
      return
    }

    resetPasswordMutation.mutate({
      email: recoveryEmail.trim(),
      code: verificationCode.trim(),
      new_password: newPassword,
    })
  }

  return (
    <div className="mx-auto max-w-md py-10">
      <Card>
        <CardHeader>
          <CardTitle>
            {recoveryStep === 'login'
              ? 'Sign in to your account'
              : recoveryStep === 'email'
                ? 'Reset your password'
                : recoveryStep === 'verify'
                  ? 'Verify your code'
                  : 'Choose a new password'}
          </CardTitle>
          <CardDescription>
            {recoveryStep === 'login'
              ? 'Sign in using your customer email and password (POST /api/user/auth/login).'
              : recoveryStep === 'email'
                ? 'Enter your email and we’ll send a verification code.'
                : recoveryStep === 'verify'
                  ? `Enter the verification code sent to ${recoveryEmail}.`
                  : 'Your code is verified. Choose a new password for your account.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {recoveryStep === 'login' ? (
            <form
              key="login"
              onSubmit={handleSubmit((values) => loginMutation.mutate(values))}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  {...register('email')}
                  placeholder="rerestore@example.com"
                />
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <button
                    type="button"
                    onClick={() => {
                      setRecoveryEmail(getValues('email') || '')
                      setRecoveryStep('email')
                    }}
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    className="pe-10"
                    {...register('password')}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute end-2.5 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-destructive">{errors.password.message}</p>
                )}
              </div>

              <Button type="submit" className="w-full" disabled={loginMutation.isPending}>
                {loginMutation.isPending ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
          ) : recoveryStep === 'email' ? (
            <form
              key="recovery-email"
              onSubmit={(event) => {
                event.preventDefault()
                forgotPasswordMutation.mutate({ email: recoveryEmail.trim() })
              }}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <Label htmlFor="recovery-email">Email</Label>
                <Input
                  id="recovery-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={recoveryEmail}
                  onChange={(event) => setRecoveryEmail(event.target.value)}
                  placeholder="rerestore@example.com"
                />
              </div>
              <Button type="submit" className="w-full" disabled={forgotPasswordMutation.isPending}>
                {forgotPasswordMutation.isPending ? 'Sending code...' : 'Send verification code'}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => setRecoveryStep('login')}
              >
                Back to sign in
              </Button>
            </form>
          ) : recoveryStep === 'verify' ? (
            <form
              key="verify-code"
              onSubmit={(event) => {
                event.preventDefault()
                verifyCodeMutation.mutate({
                  email: recoveryEmail.trim(),
                  code: verificationCode.trim(),
                })
              }}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <Label htmlFor="verification-code">Verification code</Label>
                <Input
                  id="verification-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  required
                  value={verificationCode}
                  onChange={(event) => setVerificationCode(event.target.value)}
                  placeholder="Enter your code"
                />
              </div>
              <Button type="submit" className="w-full" disabled={verifyCodeMutation.isPending}>
                {verifyCodeMutation.isPending ? 'Verifying code...' : 'Verify code'}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => setRecoveryStep('email')}
              >
                Back
              </Button>
            </form>
          ) : (
            <form key="reset-password" onSubmit={handleResetPassword} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="new-password">New password</Label>
                <Input
                  id="new-password"
                  type="password"
                  autoComplete="new-password"
                  minLength={6}
                  required
                  value={newPassword}
                  onChange={(event) => {
                    setNewPassword(event.target.value)
                    setPasswordError('')
                  }}
                  placeholder="At least 6 characters"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="confirm-password">Confirm new password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(event) => {
                    setConfirmPassword(event.target.value)
                    setPasswordError('')
                  }}
                  placeholder="Enter the new password again"
                />
                {passwordError && (
                  <p className="text-xs text-destructive" role="alert">
                    {passwordError}
                  </p>
                )}
              </div>
              <Button type="submit" className="w-full" disabled={resetPasswordMutation.isPending}>
                {resetPasswordMutation.isPending ? 'Updating password...' : 'Reset password'}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => setRecoveryStep('verify')}
              >
                Back
              </Button>
            </form>
          )}
        </CardContent>
        {recoveryStep === 'login' && (
          <CardFooter className="justify-center border-t pt-4 text-sm text-muted-foreground">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="ml-1 font-medium text-primary hover:underline">
              Create account
            </Link>
          </CardFooter>
        )}
      </Card>
    </div>
  )
}