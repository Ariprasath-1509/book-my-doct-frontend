import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { createPatientProfile } from '@/api/patients'

const schema = z.object({
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  age: z
    .string()
    .min(1, 'Age is required')
    .refine((v) => Number(v) >= 0 && Number(v) <= 150, 'Invalid age'),
  address: z.string().min(1, 'Address is required'),
  bloodGroup: z.string().min(1, 'Blood group is required'),
})

type FormValues = z.infer<typeof schema>

export function PatientProfileSetupPage() {
  const navigate = useNavigate()
  const { session, setProfileUuid } = useAuth()
  const [serverError, setServerError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { gender: 'MALE' } })

  async function onSubmit(values: FormValues) {
    if (!session) return
    setServerError(null)
    setSubmitting(true)
    try {
      const profile = await createPatientProfile({
        userUuid: session.uuid,
        ...values,
        age: Number(values.age),
      })
      setProfileUuid(profile.uuid)
      navigate('/patient/doctors')
    } catch (err: any) {
      setServerError(err?.response?.data?.message ?? 'Could not save your profile.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-lg">
      <Card>
        <CardHeader>
          <CardTitle>Complete Your Profile</CardTitle>
          <p className="mt-1 text-sm text-(--color-muted)">
            A few details so doctors know who they're treating.
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="age">Age</Label>
                <Input id="age" type="number" placeholder="28" {...register('age')} />
                {errors.age && <p className="mt-1 text-xs text-(--color-danger)">{errors.age.message}</p>}
              </div>
              <div>
                <Label htmlFor="gender">Sex</Label>
                <Select id="gender" {...register('gender')}>
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="bloodGroup">Blood Group</Label>
              <Input id="bloodGroup" placeholder="O+" {...register('bloodGroup')} />
              {errors.bloodGroup && (
                <p className="mt-1 text-xs text-(--color-danger)">{errors.bloodGroup.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="address">Address</Label>
              <Input id="address" placeholder="221B Baker Street" {...register('address')} />
              {errors.address && (
                <p className="mt-1 text-xs text-(--color-danger)">{errors.address.message}</p>
              )}
            </div>

            {serverError && <p className="text-sm text-(--color-danger)">{serverError}</p>}

            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save & Continue'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
