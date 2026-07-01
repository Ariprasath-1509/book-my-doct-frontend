import { useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { resendOtp, verifyAccount } from '@/api/auth'

const schema = z.object({
  emailOtp: z.string().min(1, 'Email OTP is required'),
  mobileOtp: z.string().min(1, 'Mobile OTP is required'),
})

type FormValues = z.infer<typeof schema>

export function VerifyOtpPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const email = searchParams.get('email') ?? ''
  const mobileNumber = searchParams.get('phone') ?? ''
  const isDoctor = location.pathname.startsWith('/doctor')
  const loginPath = isDoctor ? '/doctor/login' : '/patient/login'

  const [serverError, setServerError] = useState<string | null>(null)
  const [infoMessage, setInfoMessage] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [resending, setResending] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(values: FormValues) {
    setServerError(null)
    setInfoMessage(null)
    setSubmitting(true)
    try {
      await verifyAccount({ email, mobileNumber, ...values })
      navigate(loginPath)
    } catch (err: any) {
      setServerError(err?.response?.data?.message ?? 'Verification failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleResend() {
    setServerError(null)
    setInfoMessage(null)
    setResending(true)
    try {
      await resendOtp({ email, mobileNumber })
      setInfoMessage('OTP resent successfully.')
    } catch (err: any) {
      setServerError(err?.response?.data?.message ?? 'Could not resend OTP.')
    } finally {
      setResending(false)
    }
  }

  return (
    <AuthLayout title="Almost there" subtitle="Verify your account to start using Book My Doctor.">
      <h1 className="mb-1 text-2xl font-bold text-(--color-foreground)">Verify Your Account</h1>
      <p className="mb-6 text-sm text-(--color-muted)">
        We sent OTP codes to <span className="font-medium text-(--color-foreground)">{email}</span> and{' '}
        <span className="font-medium text-(--color-foreground)">{mobileNumber}</span>.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="emailOtp">Email OTP</Label>
          <Input id="emailOtp" placeholder="123456" {...register('emailOtp')} />
          {errors.emailOtp && (
            <p className="mt-1 text-xs text-(--color-danger)">{errors.emailOtp.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="mobileOtp">Mobile OTP</Label>
          <Input id="mobileOtp" placeholder="123456" {...register('mobileOtp')} />
          {errors.mobileOtp && (
            <p className="mt-1 text-xs text-(--color-danger)">{errors.mobileOtp.message}</p>
          )}
        </div>

        {serverError && <p className="text-sm text-(--color-danger)">{serverError}</p>}
        {infoMessage && <p className="text-sm text-(--color-success)">{infoMessage}</p>}

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Verifying...' : 'Verify Account'}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={resending}
          onClick={handleResend}
        >
          {resending ? 'Resending...' : 'Resend OTP'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-(--color-muted)">
        <Link to={loginPath} className="font-medium text-(--color-primary)">
          Back to login
        </Link>
      </p>
    </AuthLayout>
  )
}
