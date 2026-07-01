import { Outlet, Link, useNavigate } from 'react-router-dom'
import { Stethoscope, LogOut, CalendarClock, ClipboardList } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'

export function DoctorLayout() {
  const { session, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/doctor/login')
  }

  return (
    <div className="flex min-h-screen flex-col bg-(--color-background)">
      <header className="border-b border-(--color-border) bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            to="/doctor/appointments"
            className="flex items-center gap-2 text-lg font-bold text-(--color-primary)"
          >
            <Stethoscope className="h-6 w-6" />
            Book My Doctor
          </Link>
          <nav className="flex items-center gap-2">
            <Link to="/doctor/appointments">
              <Button variant="ghost" size="sm">
                <ClipboardList className="h-4 w-4" />
                Appointments
              </Button>
            </Link>
            <Link to="/doctor/schedule">
              <Button variant="ghost" size="sm">
                <CalendarClock className="h-4 w-4" />
                My Schedule
              </Button>
            </Link>
            <span className="ml-2 hidden text-sm text-(--color-muted) sm:inline">
              {session?.email}
            </span>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
