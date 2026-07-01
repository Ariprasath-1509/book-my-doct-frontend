import { useEffect, useState } from 'react'
import { Check, X, CheckCheck } from 'lucide-react'
import { AppointmentCard } from '@/components/appointment/AppointmentCard'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import {
  acceptAppointment,
  completeAppointment,
  getDoctorAppointments,
  rejectAppointment,
} from '@/api/appointments'
import type { AppointmentResponse } from '@/types/api'

function isSameDay(dateStr: string, reference: Date) {
  const d = new Date(dateStr)
  return (
    d.getFullYear() === reference.getFullYear() &&
    d.getMonth() === reference.getMonth() &&
    d.getDate() === reference.getDate()
  )
}

export function DoctorAppointmentsPage() {
  const { session } = useAuth()
  const [appointments, setAppointments] = useState<AppointmentResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [actingOn, setActingOn] = useState<string | null>(null)

  function load() {
    if (!session?.profileUuid) return
    setLoading(true)
    getDoctorAppointments(session.profileUuid)
      .then((page) => setAppointments(page.content))
      .catch(() => setError('Could not load your appointments.'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [session?.profileUuid])

  async function handleAction(uuid: string, action: 'accept' | 'reject' | 'complete') {
    setActingOn(uuid)
    setError(null)
    try {
      const fn =
        action === 'accept' ? acceptAppointment : action === 'reject' ? rejectAppointment : completeAppointment
      const updated = await fn(uuid)
      setAppointments((prev) =>
        prev.map((a) => (a.appointmentUuid === updated.appointmentUuid ? updated : a)),
      )
    } catch (err: any) {
      setError(err?.response?.data?.message ?? `Could not ${action} appointment.`)
    } finally {
      setActingOn(null)
    }
  }

  const today = new Date()
  const tomorrow = new Date()
  tomorrow.setDate(today.getDate() + 1)

  const todayAppointments = appointments.filter((a) => isSameDay(a.slotDate, today))
  const tomorrowAppointments = appointments.filter((a) => isSameDay(a.slotDate, tomorrow))
  const otherAppointments = appointments.filter(
    (a) => !isSameDay(a.slotDate, today) && !isSameDay(a.slotDate, tomorrow),
  )

  function renderGroup(title: string, list: AppointmentResponse[]) {
    if (list.length === 0) return null
    return (
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-(--color-primary)">{title}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((appointment) => (
            <AppointmentCard
              key={appointment.appointmentUuid}
              appointment={appointment}
              personLabel="Patient"
              personName={appointment.patientName}
              actions={
                appointment.status === 'PENDING' ? (
                  <>
                    <Button
                      size="sm"
                      variant="success"
                      disabled={actingOn === appointment.appointmentUuid}
                      onClick={() => handleAction(appointment.appointmentUuid, 'accept')}
                    >
                      <Check className="h-4 w-4" />
                      Accept
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      disabled={actingOn === appointment.appointmentUuid}
                      onClick={() => handleAction(appointment.appointmentUuid, 'reject')}
                    >
                      <X className="h-4 w-4" />
                      Reject
                    </Button>
                  </>
                ) : appointment.status === 'CONFIRMED' ? (
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={actingOn === appointment.appointmentUuid}
                    onClick={() => handleAction(appointment.appointmentUuid, 'complete')}
                  >
                    <CheckCheck className="h-4 w-4" />
                    Mark Completed
                  </Button>
                ) : null
              }
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-(--color-foreground)">Appointment List</h1>
        <p className="text-sm text-(--color-muted)">Review and manage your upcoming appointments.</p>
      </div>

      {error && <p className="text-sm text-(--color-danger)">{error}</p>}

      {loading ? (
        <p className="text-sm text-(--color-muted)">Loading appointments...</p>
      ) : appointments.length === 0 ? (
        <p className="text-sm text-(--color-muted)">No appointments yet.</p>
      ) : (
        <>
          {renderGroup("Today's Appointment", todayAppointments)}
          {renderGroup("Tomorrow's Appointment", tomorrowAppointments)}
          {renderGroup('Other Appointments', otherAppointments)}
        </>
      )}
    </div>
  )
}
