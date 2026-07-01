import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { registerPatient } from '@/api/auth'

const schema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Enter a valid email'),
  phoneNumber: z.string().regex(/^[0-9]{10}$/, 'Phone number must be 10 digits'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(20),
})

type FormValues = z.infer<typeof schema>

export function PatientRegisterPage() {
  const navigate = useNavigate()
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
      await registerPatient(values)
      // OTP verification is disabled for MVP: backend activates the account
      // immediately on registration (see AuthServiceImpl), so skip straight to login.
      navigate('/patient/login', {
        state: { registered: true },
      })
    } catch (err: any) {
      setServerError(err?.response?.data?.message ?? 'Registration failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout title="Join Book My Doctor" subtitle="Create an account to book appointments with trusted doctors.">
      <h1 className="mb-1 text-2xl font-bold text-(--color-foreground)">Patient Registration</h1>
      <p className="mb-6 text-sm text-(--color-muted)">
        Already have an account?{' '}
        <Link to="/patient/login" className="font-medium text-(--color-primary)">
          Login
        </Link>
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="firstName">First Name</Label>
            <Input id="firstName" placeholder="Jane" {...register('firstName')} />
            {errors.firstName && (
              <p className="mt-1 text-xs text-(--color-danger)">{errors.firstName.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="lastName">Last Name</Label>
            <Input id="lastName" placeholder="Doe" {...register('lastName')} />
            {errors.lastName && (
              <p className="mt-1 text-xs text-(--color-danger)">{errors.lastName.message}</p>
            )}
          </div>
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" {...register('email')} />
          {errors.email && <p className="mt-1 text-xs text-(--color-danger)">{errors.email.message}</p>}
        </div>
        <div>
          <Label htmlFor="phoneNumber">Phone Number</Label>
          <Input id="phoneNumber" placeholder="9876543210" {...register('phoneNumber')} />
          {errors.phoneNumber && (
            <p className="mt-1 text-xs text-(--color-danger)">{errors.phoneNumber.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" placeholder="At least 8 characters" {...register('password')} />
          {errors.password && (
            <p className="mt-1 text-xs text-(--color-danger)">{errors.password.message}</p>
          )}
        </div>

        {serverError && <p className="text-sm text-(--color-danger)">{serverError}</p>}

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Creating account...' : 'Create Account'}
        </Button>
      </form>
    </AuthLayout>
  )
}
