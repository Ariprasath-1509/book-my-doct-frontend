import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import * as authApi from '@/api/auth'
import { findDoctorProfileByUserUuid } from '@/api/doctors'
import { normalizeRole } from '@/lib/utils'

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
})

type FormValues = z.infer<typeof schema>

export function DoctorLoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, setProfileUuid } = useAuth()
  const justRegistered = Boolean((location.state as { registered?: boolean } | null)?.registered)
  const [serverError, setServerError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(values: FormValues) {
    setServerError(null)
    setSubmitting(true)
    try {
      const response = await authApi.login(values)
      if (normalizeRole(response.role) !== 'DOCTOR') {
        setServerError('This account is not registered as a doctor.')
        return
      }
      login(response)

      const profile = await findDoctorProfileByUserUuid(response.uuid)
      if (profile) {
        setProfileUuid(profile.doctorUuid)
        navigate('/doctor/appointments')
      } else {
        navigate('/doctor/profile-setup')
      }
    } catch (err: any) {
      setServerError(err?.response?.data?.message ?? 'Login failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Grow your practice"
      subtitle="Manage your schedule and appointments in one place."
    >
      <h1 className="mb-1 text-2xl font-bold text-(--color-foreground)">Doctor Login</h1>
      <p className="mb-6 text-sm text-(--color-muted)">
        New here?{' '}
        <Link to="/doctor/register" className="font-medium text-(--color-primary)">
          Create an account
        </Link>
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" {...register('email')} />
          {errors.email && <p className="mt-1 text-xs text-(--color-danger)">{errors.email.message}</p>}
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" placeholder="********" {...register('password')} />
          {errors.password && (
            <p className="mt-1 text-xs text-(--color-danger)">{errors.password.message}</p>
          )}
        </div>

        {justRegistered && !serverError && (
          <p className="text-sm text-(--color-success)">
            Account created successfully. Please sign in.
          </p>
        )}
        {serverError && <p className="text-sm text-(--color-danger)">{serverError}</p>}

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Signing in...' : 'Login'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-(--color-muted)">
        Are you a patient?{' '}
        <Link to="/patient/login" className="font-medium text-(--color-primary)">
          Login here
        </Link>
      </p>
    </AuthLayout>
  )
}
