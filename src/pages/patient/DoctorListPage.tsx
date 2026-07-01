import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { DoctorSearchBar, type DoctorSearchFilters } from '@/components/doctor/DoctorSearchBar'
import { DoctorCard } from '@/components/doctor/DoctorCard'
import { Button } from '@/components/ui/button'
import { searchDoctors } from '@/api/doctors'
import type { DoctorSearchResponse } from '@/types/api'

const EMPTY_FILTERS: DoctorSearchFilters = { name: '', specialization: '', city: '' }
const PAGE_SIZE = 8

export function DoctorListPage() {
  const [filters, setFilters] = useState<DoctorSearchFilters>(EMPTY_FILTERS)
  const [doctors, setDoctors] = useState<DoctorSearchResponse[]>([])
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    searchDoctors({
      name: filters.name || undefined,
      specialization: filters.specialization || undefined,
      city: filters.city || undefined,
      page,
      size: PAGE_SIZE,
    })
      .then((result) => {
        if (cancelled) return
        setDoctors(result.content)
        setTotalPages(result.totalPages)
      })
      .catch(() => {
        if (!cancelled) setError('Could not load doctors. Please try again.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [filters, page])

  function handleSearch(newFilters: DoctorSearchFilters) {
    setPage(0)
    setFilters(newFilters)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-(--color-foreground)">Find a Doctor</h1>
        <p className="text-sm text-(--color-muted)">
          Search by name, specialization, or city to book your next appointment.
        </p>
      </div>

      <DoctorSearchBar initialFilters={filters} onSearch={handleSearch} />

      {error && <p className="text-sm text-(--color-danger)">{error}</p>}

      {loading ? (
        <p className="text-sm text-(--color-muted)">Loading doctors...</p>
      ) : doctors.length === 0 ? (
        <p className="text-sm text-(--color-muted)">No doctors found matching your search.</p>
      ) : (
        <motion.div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.uuid} doctor={doctor} />
          ))}
        </motion.div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-(--color-muted)">
            Page {page + 1} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages - 1}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  )
}
