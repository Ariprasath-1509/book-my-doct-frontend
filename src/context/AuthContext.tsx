import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { LoginResponse, Role } from '@/types/api'
import { normalizeRole } from '@/lib/utils'

export interface Session {
  uuid: string
  email: string
  role: Role
  /** PatientProfile.uuid or DoctorProfile.uuid (distinct from the User uuid above). Null until profile setup is complete. */
  profileUuid: string | null
}

interface AuthContextValue {
  session: Session | null
  login: (response: LoginResponse) => void
  logout: () => void
  setProfileUuid: (profileUuid: string) => void
}

const STORAGE_KEY = 'bmd_session'

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Session) : null
  })

  useEffect(() => {
    if (session) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [session])

  function login(response: LoginResponse) {
    setSession({
      uuid: response.uuid,
      email: response.email,
      role: normalizeRole(response.role),
      profileUuid: null,
    })
  }

  function logout() {
    setSession(null)
  }

  function setProfileUuid(profileUuid: string) {
    setSession((prev) => (prev ? { ...prev, profileUuid } : prev))
  }

  return (
    <AuthContext.Provider value={{ session, login, logout, setProfileUuid }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
