import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, MapPin, Phone, Star } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { BookAppointmentModal } from '@/components/doctor/BookAppointmentModal'
import { getDoctorByUuid } from '@/api/doctors'
import type { DoctorProfileResponse } from '@/types/api'

export function DoctorDetailPage() {
  const { doctorUuid } = useParams<{ doctorUuid: string }>()
  const navigate = useNavigate()
  const [doctor, setDoctor] = useState<DoctorProfileResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [bookedMessage, setBookedMessage] = useState<string | null>(null)

  useEffect(() => {
    if (!doctorUuid) return
    setLoading(true)
    getDoctorByUuid(doctorUuid)
      .then(setDoctor)
      .finally(() => setLoading(false))
  }, [doctorUuid])

  if (loading) {
    return <p className="text-sm text-(--color-muted)">Loading doctor profile...</p>
  }

  if (!doctor) {
    return <p className="text-sm text-(--color-danger)">Doctor not found.</p>
  }

  return (
    <div className="space-y-6">
      <Link
        to="/patient/doctors"
        className="inline-flex items-center gap-1 text-sm font-medium text-(--color-muted) hover:text-(--color-primary)"
      >
        <ChevronLeft className="h-4 w-4" />
        Back
      </Link>

      <Card className="overflow-hidden">
        <CardContent className="flex flex-col items-center gap-4 py-8 text-center sm:flex-row sm:text-left">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-(--color-primary-light) text-3xl font-bold text-(--color-primary)">
            {doctor.doctorName?.[0]}
          </div>
          <div className="flex-1">
            <Badge variant="warning" className="mb-2 gap-1">
              <Star className="h-3 w-3 fill-current" />
              {doctor.averageRating?.toFixed(1) ?? '0.0'} ({doctor.totalReviews ?? 0} reviews)
            </Badge>
            <h1 className="text-2xl font-bold text-(--color-foreground)">{doctor.doctorName}</h1>
            <p className="text-(--color-primary)">{doctor.specializationName}</p>
            <p className="mt-1 text-sm text-(--color-muted)">
              {doctor.experienceYears} years experience &middot; {doctor.clinicName}
            </p>
            <p className="mt-1 flex items-center justify-center gap-1 text-sm text-(--color-muted) sm:justify-start">
              <MapPin className="h-4 w-4" />
              {doctor.address}, {doctor.city}, {doctor.state} {doctor.pincode}
            </p>
            <p className="mt-1 text-sm font-semibold text-(--color-foreground)">
              Consultation Fee: ₹{doctor.consultationFee}
            </p>
          </div>
          <Button size="lg" onClick={() => setModalOpen(true)}>
            <Phone className="h-4 w-4" />
            Book an Appointment
          </Button>
        </CardContent>
      </Card>

      {bookedMessage && (
        <p className="rounded-lg bg-green-50 p-3 text-sm font-medium text-(--color-success)">
          {bookedMessage}
        </p>
      )}

      <BookAppointmentModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        doctorUuid={doctor.doctorUuid}
        doctorName={doctor.doctorName}
        onBooked={() => {
          setBookedMessage('Appointment booked successfully! View it under My Appointments.')
          setTimeout(() => navigate('/patient/appointments'), 1200)
        }}
      />
    </div>
  )
}
