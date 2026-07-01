import { apiClient, unwrap } from './client'
import type {
  ApiResponse,
  AppointmentResponse,
  CreateAppointmentRequest,
  PageResponse,
} from '@/types/api'

export function createAppointment(payload: CreateAppointmentRequest) {
  return unwrap(
    apiClient.post<ApiResponse<AppointmentResponse>>('/v1/appointments', payload),
  )
}

export function getAppointment(appointmentUuid: string) {
  return unwrap(
    apiClient.get<ApiResponse<AppointmentResponse>>(`/v1/appointments/${appointmentUuid}`),
  )
}

export function getPatientAppointments(patientUuid: string, page = 0, size = 50) {
  return unwrap(
    apiClient.get<ApiResponse<PageResponse<AppointmentResponse>>>(
      `/v1/patients/${patientUuid}/appointments`,
      { params: { page, size } },
    ),
  )
}

export function getDoctorAppointments(doctorUuid: string, page = 0, size = 50) {
  return unwrap(
    apiClient.get<ApiResponse<PageResponse<AppointmentResponse>>>(
      `/v1/doctors/${doctorUuid}/appointments`,
      { params: { page, size } },
    ),
  )
}

function lifecycleAction(appointmentUuid: string, action: string) {
  return unwrap(
    apiClient.put<ApiResponse<AppointmentResponse>>(
      `/appointments/${appointmentUuid}/${action}`,
    ),
  )
}

export const acceptAppointment = (uuid: string) => lifecycleAction(uuid, 'accept')
export const rejectAppointment = (uuid: string) => lifecycleAction(uuid, 'reject')
export const cancelAppointment = (uuid: string) => lifecycleAction(uuid, 'cancel')
export const completeAppointment = (uuid: string) => lifecycleAction(uuid, 'complete')
export const rescheduleAppointment = (uuid: string) => lifecycleAction(uuid, 'reschedule')
