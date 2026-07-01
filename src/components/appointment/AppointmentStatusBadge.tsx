import { Badge } from '@/components/ui/badge'
import type { AppointmentStatus } from '@/types/api'

const STATUS_VARIANT: Record<AppointmentStatus, 'default' | 'success' | 'warning' | 'danger' | 'muted'> = {
  PENDING: 'warning',
  CONFIRMED: 'success',
  REJECTED: 'danger',
  CANCELLED: 'muted',
  COMPLETED: 'default',
  RESCHEDULED: 'warning',
}

export function AppointmentStatusBadge({ status }: { status: AppointmentStatus }) {
  return <Badge variant={STATUS_VARIANT[status]}>{status}</Badge>
}
