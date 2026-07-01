import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '@/context/AuthContext'
import { ProtectedRoute } from '@/routes/ProtectedRoute'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { PatientLayout } from '@/components/layout/PatientLayout'
import { DoctorLayout } from '@/components/layout/DoctorLayout'

import { LandingPage } from '@/pages/LandingPage'

import { PatientLoginPage } from '@/pages/patient/PatientLoginPage'
import { PatientRegisterPage } from '@/pages/patient/PatientRegisterPage'
import { PatientProfileSetupPage } from '@/pages/patient/PatientProfileSetupPage'
import { DoctorListPage } from '@/pages/patient/DoctorListPage'
import { DoctorDetailPage } from '@/pages/patient/DoctorDetailPage'
import { MyAppointmentsPage } from '@/pages/patient/MyAppointmentsPage'

import { DoctorLoginPage } from '@/pages/doctor/DoctorLoginPage'
import { DoctorRegisterPage } from '@/pages/doctor/DoctorRegisterPage'
import { DoctorProfileSetupPage } from '@/pages/doctor/DoctorProfileSetupPage'
import { MySchedulePage } from '@/pages/doctor/MySchedulePage'
import { DoctorAppointmentsPage } from '@/pages/doctor/DoctorAppointmentsPage'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />

            <Route path="/patient/login" element={<PatientLoginPage />} />
            <Route path="/patient/register" element={<PatientRegisterPage />} />

            <Route path="/doctor/login" element={<DoctorLoginPage />} />
            <Route path="/doctor/register" element={<DoctorRegisterPage />} />
          </Route>

          <Route element={<ProtectedRoute role="PATIENT" redirectTo="/patient/login" />}>
            <Route element={<PatientLayout />}>
              <Route path="/patient/profile-setup" element={<PatientProfileSetupPage />} />
              <Route path="/patient/doctors" element={<DoctorListPage />} />
              <Route path="/patient/doctors/:doctorUuid" element={<DoctorDetailPage />} />
              <Route path="/patient/appointments" element={<MyAppointmentsPage />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute role="DOCTOR" redirectTo="/doctor/login" />}>
            <Route element={<DoctorLayout />}>
              <Route path="/doctor/profile-setup" element={<DoctorProfileSetupPage />} />
              <Route path="/doctor/schedule" element={<MySchedulePage />} />
              <Route path="/doctor/appointments" element={<DoctorAppointmentsPage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
