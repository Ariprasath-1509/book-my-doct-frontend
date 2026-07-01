import { useEffect, useState } from 'react'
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
import { createDoctorProfile, getSpecializations } from '@/api/doctors'
import type { SpecializationResponse } from '@/types/api'

const schema = z.object({
  specializationUuid: z.string().min(1, 'Specialization is required'),
  experienceYears: z
    .string()
    .min(1, 'Experience is required')
    .refine((v) => Number(v) >= 0, 'Cannot be negative'),
  consultationFee: z
    .string()
    .min(1, 'Consultation fee is required')
    .refine((v) => Number(v) >= 0, 'Cannot be negative'),
  licenseNumber: z.string().min(1, 'License number is required'),
  clinicName: z.string().min(1, 'Clinic name is required'),
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  pincode: z.string().min(1, 'Pincode is required'),
  consultationMode: z.enum(['IN_PERSON', 'ONLINE', 'BOTH']),
})

type FormValues = z.infer<typeof schema>

export function DoctorProfileSetupPage() {
  const navigate = useNavigate()
  const { session, setProfileUuid } = useAuth()
  const [specializations, setSpecializations] = useState<SpecializationResponse[]>([])
  const [serverError, setServerError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { consultationMode: 'IN_PERSON' },
  })

  useEffect(() => {
    getSpecializations().then(setSpecializations).catch(() => setSpecializations([]))
  }, [])

  async function onSubmit(values: FormValues) {
    if (!session) return
    setServerError(null)
    setSubmitting(true)
    try {
      const profile = await createDoctorProfile({
        userUuid: session.uuid,
        ...values,
        experienceYears: Number(values.experienceYears),
        consultationFee: Number(values.consultationFee),
      })
      setProfileUuid(profile.doctorUuid)
      navigate('/doctor/schedule')
    } catch (err: any) {
      setServerError(err?.response?.data?.message ?? 'Could not save your profile.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-xl">
      <Card>
        <CardHeader>
          <CardTitle>Complete Your Doctor Profile</CardTitle>
          <p className="mt-1 text-sm text-(--color-muted)">
            Patients will see this information when searching for a doctor.
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="specializationUuid">Specialization</Label>
              <Select id="specializationUuid" {...register('specializationUuid')}>
                <option value="">Select specialization</option>
                {specializations.map((spec) => (
                  <option key={spec.specializationUuid} value={spec.specializationUuid}>
                    {spec.name}
                  </option>
                ))}
              </Select>
              {errors.specializationUuid && (
                <p className="mt-1 text-xs text-(--color-danger)">
                  {errors.specializationUuid.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="experienceYears">Experience (years)</Label>
                <Input id="experienceYears" type="number" {...register('experienceYears')} />
                {errors.experienceYears && (
                  <p className="mt-1 text-xs text-(--color-danger)">
                    {errors.experienceYears.message}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="consultationFee">Consultation Fee (₹)</Label>
                <Input id="consultationFee" type="number" {...register('consultationFee')} />
                {errors.consultationFee && (
                  <p className="mt-1 text-xs text-(--color-danger)">
                    {errors.consultationFee.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="licenseNumber">License Number</Label>
              <Input id="licenseNumber" {...register('licenseNumber')} />
              {errors.licenseNumber && (
                <p className="mt-1 text-xs text-(--color-danger)">{errors.licenseNumber.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="clinicName">Clinic Name</Label>
              <Input id="clinicName" {...register('clinicName')} />
              {errors.clinicName && (
                <p className="mt-1 text-xs text-(--color-danger)">{errors.clinicName.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="address">Address</Label>
              <Input id="address" {...register('address')} />
              {errors.address && (
                <p className="mt-1 text-xs text-(--color-danger)">{errors.address.message}</p>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="city">City</Label>
                <Input id="city" {...register('city')} />
                {errors.city && <p className="mt-1 text-xs text-(--color-danger)">{errors.city.message}</p>}
              </div>
              <div>
                <Label htmlFor="state">State</Label>
                <Input id="state" {...register('state')} />
                {errors.state && (
                  <p className="mt-1 text-xs text-(--color-danger)">{errors.state.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="pincode">Pincode</Label>
                <Input id="pincode" {...register('pincode')} />
                {errors.pincode && (
                  <p className="mt-1 text-xs text-(--color-danger)">{errors.pincode.message}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="consultationMode">Consultation Mode</Label>
              <Select id="consultationMode" {...register('consultationMode')}>
                <option value="IN_PERSON">In Person</option>
                <option value="ONLINE">Online</option>
                <option value="BOTH">Both</option>
              </Select>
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
