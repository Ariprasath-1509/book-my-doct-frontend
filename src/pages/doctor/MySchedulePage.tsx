import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CalendarPlus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { createSchedule, generateSlots, getAllSchedules } from '@/api/doctors'
import { formatTime } from '@/lib/utils'
import type { DayOfWeek, ScheduleResponse } from '@/types/api'

const DAYS: DayOfWeek[] = [
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
]

const scheduleSchema = z.object({
  dayOfWeek: z.enum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']),
  startTime: z.string().min(1, 'Start time is required'),
  endTime: z.string().min(1, 'End time is required'),
  slotDurationInMinutes: z
    .string()
    .min(1, 'Slot duration is required')
    .refine((v) => Number(v) >= 5 && Number(v) <= 240, 'Must be between 5 and 240 minutes'),
})

type ScheduleFormValues = z.infer<typeof scheduleSchema>

export function MySchedulePage() {
  const { session } = useAuth()
  const [schedules, setSchedules] = useState<ScheduleResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [generatingFor, setGeneratingFor] = useState<string | null>(null)
  const [slotRange, setSlotRange] = useState({ startDate: '', endDate: '' })
  const [genMessage, setGenMessage] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ScheduleFormValues>({
    resolver: zodResolver(scheduleSchema),
    defaultValues: { dayOfWeek: 'MONDAY', slotDurationInMinutes: '30' },
  })

  function loadSchedules() {
    if (!session?.profileUuid) return
    setLoading(true)
    getAllSchedules()
      .then((all) => setSchedules(all.filter((s) => s.doctorUuid === session.profileUuid)))
      .catch(() => setError('Could not load your schedules.'))
      .finally(() => setLoading(false))
  }

  useEffect(loadSchedules, [session?.profileUuid])

  async function onCreateSchedule(values: ScheduleFormValues) {
    if (!session?.profileUuid) return
    setError(null)
    try {
      await createSchedule({
        doctorUuid: session.profileUuid,
        startTime: `${values.startTime}:00`,
        endTime: `${values.endTime}:00`,
        dayOfWeek: values.dayOfWeek,
        slotDurationInMinutes: Number(values.slotDurationInMinutes),
      })
      reset()
      loadSchedules()
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Could not create schedule.')
    }
  }

  async function handleGenerateSlots(scheduleUuid: string) {
    if (!slotRange.startDate || !slotRange.endDate) return
    setGenMessage(null)
    setError(null)
    try {
      const created = await generateSlots(scheduleUuid, slotRange)
      setGenMessage(`${created.length} slot(s) generated successfully.`)
      setGeneratingFor(null)
      setSlotRange({ startDate: '', endDate: '' })
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Could not generate slots.')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-(--color-foreground)">My Schedule</h1>
        <p className="text-sm text-(--color-muted)">
          Define your weekly availability, then generate bookable slots for a date range.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add Weekly Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onCreateSchedule)} className="grid gap-4 sm:grid-cols-4">
            <div>
              <Label htmlFor="dayOfWeek">Day</Label>
              <Select id="dayOfWeek" {...register('dayOfWeek')}>
                {DAYS.map((day) => (
                  <option key={day} value={day}>
                    {day.charAt(0) + day.slice(1).toLowerCase()}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="startTime">Start Time</Label>
              <Input id="startTime" type="time" {...register('startTime')} />
              {errors.startTime && (
                <p className="mt-1 text-xs text-(--color-danger)">{errors.startTime.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="endTime">End Time</Label>
              <Input id="endTime" type="time" {...register('endTime')} />
              {errors.endTime && (
                <p className="mt-1 text-xs text-(--color-danger)">{errors.endTime.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="slotDurationInMinutes">Slot Duration (min)</Label>
              <Input id="slotDurationInMinutes" type="number" {...register('slotDurationInMinutes')} />
              {errors.slotDurationInMinutes && (
                <p className="mt-1 text-xs text-(--color-danger)">
                  {errors.slotDurationInMinutes.message}
                </p>
              )}
            </div>
            <div className="sm:col-span-4">
              <Button type="submit">
                <CalendarPlus className="h-4 w-4" />
                Add Schedule
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {error && <p className="text-sm text-(--color-danger)">{error}</p>}
      {genMessage && <p className="text-sm text-(--color-success)">{genMessage}</p>}

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-(--color-foreground)">Your Schedules</h2>
        {loading ? (
          <p className="text-sm text-(--color-muted)">Loading...</p>
        ) : schedules.length === 0 ? (
          <p className="text-sm text-(--color-muted)">No schedules yet. Add one above.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {schedules.map((schedule) => (
              <Card key={schedule.uuid}>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-(--color-foreground)">
                      {schedule.dayOfWeek.charAt(0) + schedule.dayOfWeek.slice(1).toLowerCase()}
                    </span>
                    <span className="text-sm text-(--color-muted)">
                      {formatTime(schedule.startTime)} - {formatTime(schedule.endTime)}
                    </span>
                  </div>
                  <p className="text-xs text-(--color-muted)">
                    {schedule.slotDurationInMinutes} min slots
                  </p>

                  {generatingFor === schedule.uuid ? (
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <Input
                          type="date"
                          value={slotRange.startDate}
                          onChange={(e) =>
                            setSlotRange((r) => ({ ...r, startDate: e.target.value }))
                          }
                        />
                        <Input
                          type="date"
                          value={slotRange.endDate}
                          onChange={(e) => setSlotRange((r) => ({ ...r, endDate: e.target.value }))}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleGenerateSlots(schedule.uuid)}>
                          Generate Slots
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setGeneratingFor(null)}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button size="sm" variant="outline" onClick={() => setGeneratingFor(schedule.uuid)}>
                      Generate Slots
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
