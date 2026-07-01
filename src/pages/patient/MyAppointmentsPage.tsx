import { useEffect, useState } from 'react'
import { AppointmentCard } from '@/components/appointment/AppointmentCard'
import { useAuth } from '@/context/AuthContext'
import { getPatientAppointments } from '@/api/appointments'
import type { AppointmentResponse } from '@/types/api'

export function MyAppointmentsPage() {
  const { session } = useAuth()
  const [appointments, setAppointments] = useState<AppointmentResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!session?.profileUuid) return
    setLoading(true)
    getPatientAppointments(session.profileUuid)
      .then((page) => setAppointments(page.content))
      .catch(() => setError('Could not load your appointments.'))
      .finally(() => setLoading(false))
  }, [session?.profileUuid])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-(--color-foreground)">My Appointments</h1>
        <p className="text-sm text-(--color-muted)">Track the status of your upcoming and past visits.</p>
      </div>

      {error && <p className="text-sm text-(--color-danger)">{error}</p>}

      {loading ? (
        <p className="text-sm text-(--color-muted)">Loading appointments...</p>
      ) : appointments.length === 0 ? (
        <p className="text-sm text-(--color-muted)">
          You haven't booked any appointments yet. Find a doctor to get started.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {appointments.map((appointment) => (
            <AppointmentCard
              key={appointment.appointmentUuid}
              appointment={appointment}
              personLabel="Doctor"
              personName={appointment.doctorName}
            />
          ))}
        </div>
      )}
    </div>
  )
}
