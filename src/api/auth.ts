import { apiClient, unwrap } from './client'
import type {
  ApiResponse,
  LoginRequest,
  LoginResponse,
  RegisterDoctorRequest,
  RegisterPatientRequest,
  ResendOtpRequest,
  UserProfileResponse,
  VerifyAccountRequest,
} from '@/types/api'

export function login(payload: LoginRequest) {
  return unwrap(apiClient.post<ApiResponse<LoginResponse>>('/v1/auth/login', payload))
}

export function registerPatient(payload: RegisterPatientRequest) {
  const formData = new FormData()
  formData.append(
    'patientRequest',
    new Blob([JSON.stringify(payload)], { type: 'application/json' }),
  )
  return unwrap(
    apiClient.post<ApiResponse<UserProfileResponse>>('/v1/auth/register/patient', formData),
  )
}

export function registerDoctor(payload: RegisterDoctorRequest) {
  const formData = new FormData()
  formData.append(
    'doctorRequest',
    new Blob([JSON.stringify(payload)], { type: 'application/json' }),
  )
  return unwrap(
    apiClient.post<ApiResponse<UserProfileResponse>>('/v1/auth/register/doctor', formData),
  )
}

export function verifyAccount(payload: VerifyAccountRequest) {
  return unwrap(apiClient.post<ApiResponse<string>>('/v1/auth/verify-account', payload))
}

export function resendOtp(payload: ResendOtpRequest) {
  return unwrap(apiClient.post<ApiResponse<void>>('/v1/auth/resend-otp', payload))
}
