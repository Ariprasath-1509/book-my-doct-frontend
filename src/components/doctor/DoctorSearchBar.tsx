import { useState, type FormEvent } from 'react'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export interface DoctorSearchFilters {
  name: string
  specialization: string
  city: string
}

interface DoctorSearchBarProps {
  initialFilters: DoctorSearchFilters
  onSearch: (filters: DoctorSearchFilters) => void
}

export function DoctorSearchBar({ initialFilters, onSearch }: DoctorSearchBarProps) {
  const [filters, setFilters] = useState(initialFilters)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    onSearch(filters)
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-4">
      <Input
        placeholder="Doctor name"
        value={filters.name}
        onChange={(e) => setFilters((f) => ({ ...f, name: e.target.value }))}
      />
      <Input
        placeholder="Specialization (e.g. Cardiology)"
        value={filters.specialization}
        onChange={(e) => setFilters((f) => ({ ...f, specialization: e.target.value }))}
      />
      <Input
        placeholder="City"
        value={filters.city}
        onChange={(e) => setFilters((f) => ({ ...f, city: e.target.value }))}
      />
      <Button type="submit">
        <Search className="h-4 w-4" />
        Search
      </Button>
    </form>
  )
}
