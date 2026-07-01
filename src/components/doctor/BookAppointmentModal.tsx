import { useEffect, useMemo, useState } from 'react'
import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/context/AuthContext'
import { getAvailableSlots } from '@/api/doctors'
import { getPatientByUuid } from '@/api/patients'
import { createAppointment } from '@/api/appointments'
import { formatDate, formatTime } from '@/lib/utils'
import type { PatientProfileResponse, SlotResponse } from '@/types/api'

interface BookAppointmentModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  doctorUuid: string
  doctorName: string
  onBooked: () => void
}

export function BookAppointmentModal({
  open,
  onOpenChange,
  doctorUuid,
  doctorName,
  onBooked,
}: BookAppointmentModalProps) {
  const { session } = useAuth()
  const [slots, setSlots] = useState<SlotResponse[]>([])
  const [patient, setPatient] = useState<PatientProfileResponse | null>(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedSlotUuid, setSelectedSlotUuid] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Load available slots independently — does not need profileUuid
  useEffect(() => {
    if (!open) return
    setLoading(true)
    setError(null)
    setSlots([])
    setSelectedDate('')
    setSelectedSlotUuid('')
    getAvailableSlots(doctorUuid)
      .then((slotPage) => {
        setSlots(slotPage.content)
        if (slotPage.content.length > 0) {
          setSelectedDate(slotPage.content[0].slotDate)
        }
      })
      .catch(() => setError('Could not load available slots.'))
      .finally(() => setLoading(false))
  }, [open, doctorUuid])

  // Load patient info separately — only when profileUuid is available
  useEffect(() => {
    if (!open || !session?.profileUuid) return
    getPatientByUuid(session.profileUuid)
      .then(setPatient)
      .catch(() => {/* patient info is non-critical, show nothing */})
  }, [open, session?.profileUuid])

  const availableDates = useMemo(
    () => Array.from(new Set(slots.map((s) => s.slotDate))).sort(),
    [slots],
  )

  const slotsForDate = useMemo(
    () => slots.filter((s) => s.slotDate === selectedDate),
    [slots, selectedDate],
  )

  async function handleConfirm() {
    if (!session?.profileUuid || !selectedSlotUuid) return
    setSubmitting(true)
    setError(null)
    try {
      await createAppointment({ patientUuid: session.profileUuid, slotUuid: selectedSlotUuid })
      onBooked()
      onOpenChange(false)
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Could not book this slot. It may already be taken.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent open={open}>
        <DialogHeader>Book an Appointment</DialogHeader>
        <div className="space-y-6 p-5">
          <section>
            <h4 className="mb-3 text-sm font-semibold text-(--color-primary)">Basic Info</h4>
            {patient ? (
              <dl className="grid grid-cols-2 gap-y-2 text-sm">
                <dt className="text-(--color-muted)">Name</dt>
                <dd className="font-medium">{patient.patientName}</dd>
                <dt className="text-(--color-muted)">Age</dt>
                <dd className="font-medium">{patient.age} Yrs</dd>
                <dt className="text-(--color-muted)">Sex</dt>
                <dd className="font-medium">{patient.gender}</dd>
                <dt className="text-(--color-muted)">Blood Group</dt>
                <dd className="font-medium">{patient.bloodGroup}</dd>
              </dl>
            ) : (
              <p className="text-sm text-(--color-muted)">Loading patient info...</p>
            )}
          </section>

          <section>
            <h4 className="mb-3 text-sm font-semibold text-(--color-primary)">
              Booking Details with Dr. {doctorName}
            </h4>

            {loading ? (
              <p className="text-sm text-(--color-muted)">Loading available slots...</p>
            ) : availableDates.length === 0 ? (
              <p className="text-sm text-(--color-muted)">No available slots for this doctor right now.</p>
            ) : (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="slotDate">Date</Label>
                  <Select
                    id="slotDate"
                    value={selectedDate}
                    onChange={(e) => {
                      setSelectedDate(e.target.value)
                      setSelectedSlotUuid('')
                    }}
                  >
                    {availableDates.map((date) => (
                      <option key={date} value={date}>
                        {formatDate(date)}
                      </option>
                    ))}
                  </Select>
                </div>
                <div>
                  <Label htmlFor="slotTime">Preferred Time</Label>
                  <Select
                    id="slotTime"
                    value={selectedSlotUuid}
                    onChange={(e) => setSelectedSlotUuid(e.target.value)}
                  >
                    <option value="">Select a time</option>
                    {slotsForDate.map((slot) => (
                      <option key={slot.uuid} value={slot.uuid}>
                        {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>
            )}
          </section>

          {!session?.profileUuid && (
            <p className="text-sm text-(--color-danger)">
              Patient profile not found. Please complete your profile setup before booking.
            </p>
          )}

          {error && <p className="text-sm text-(--color-danger)">{error}</p>}

          <Button
            className="w-full"
            disabled={!selectedSlotUuid || submitting || !session?.profileUuid}
            onClick={handleConfirm}
          >
            {submitting ? 'Booking...' : 'Book an Appointment'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
