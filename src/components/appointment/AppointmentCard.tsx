import type { ReactNode } from 'react'
import { Calendar, Clock, User } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { AppointmentStatusBadge } from './AppointmentStatusBadge'
import { formatDate, formatTime } from '@/lib/utils'
import type { AppointmentResponse } from '@/types/api'

interface AppointmentCardProps {
  appointment: AppointmentResponse
  /** Show the other party's name: doctor name for patients, patient name for doctors */
  personLabel: string
  personName: string
  actions?: ReactNode
}

export function AppointmentCard({ appointment, personLabel, personName, actions }: AppointmentCardProps) {
  return (
    <Card>
      <CardContent className="space-y-2">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-(--color-foreground)">
            <User className="h-4 w-4 text-(--color-primary)" />
            {personLabel}: {personName}
          </div>
          <AppointmentStatusBadge status={appointment.status} />
        </div>
        <div className="flex items-center gap-1 text-sm text-(--color-muted)">
          <Calendar className="h-4 w-4" />
          {formatDate(appointment.slotDate)}
        </div>
        <div className="flex items-center gap-1 text-sm text-(--color-muted)">
          <Clock className="h-4 w-4" />
          {formatTime(appointment.startTime)} - {formatTime(appointment.endTime)}
        </div>
        <p className="text-xs text-(--color-muted)">Ref: {appointment.appointmentReference}</p>
        {actions && <div className="flex gap-2 pt-2">{actions}</div>}
      </CardContent>
    </Card>
  )
}
