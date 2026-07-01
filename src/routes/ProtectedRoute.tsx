import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import type { Role } from '@/types/api'

interface ProtectedRouteProps {
  role: Role
  redirectTo: string
}

export function ProtectedRoute({ role, redirectTo }: ProtectedRouteProps) {
  const { session } = useAuth()

  if (!session || session.role !== role) {
    return <Navigate to={redirectTo} replace />
  }

  return <Outlet />
}
