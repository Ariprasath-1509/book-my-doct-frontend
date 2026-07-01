import { Link } from 'react-router-dom'
import { Star, MapPin, Phone } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { DoctorSearchResponse } from '@/types/api'

export function DoctorCard({ doctor }: { doctor: DoctorSearchResponse }) {
  return (
    <Card className="flex flex-col">
      <CardContent className="flex flex-1 flex-col items-center text-center">
        <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-(--color-primary-light) text-2xl font-bold text-(--color-primary)">
          {doctor.firstName?.[0]}
          {doctor.lastName?.[0]}
        </div>
        <Badge variant="warning" className="mb-2 gap-1">
          <Star className="h-3 w-3 fill-current" />
          {doctor.averageRating?.toFixed(1) ?? '0.0'} ({doctor.totalReviews ?? 0})
        </Badge>
        <h3 className="text-lg font-semibold text-(--color-foreground)">
          Dr. {doctor.firstName} {doctor.lastName}
        </h3>
        <p className="text-sm text-(--color-primary)">{doctor.specializationName}</p>
        <p className="mt-1 text-xs text-(--color-muted)">
          {doctor.experienceYears} yrs experience &middot; ₹{doctor.consultationFee}
        </p>
        {doctor.city && (
          <p className="mt-1 flex items-center gap-1 text-xs text-(--color-muted)">
            <MapPin className="h-3 w-3" />
            {doctor.city}
          </p>
        )}
        <div className="mt-4 w-full border-t border-(--color-border) pt-4">
          <Link to={`/patient/doctors/${doctor.uuid}`}>
            <Button className="w-full" size="sm">
              <Phone className="h-4 w-4" />
              Book an Appointment
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
