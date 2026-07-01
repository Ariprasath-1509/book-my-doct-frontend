import { apiClient, unwrap } from './client'
import type {
  ApiResponse,
  DoctorProfileRequest,
  DoctorProfileResponse,
  DoctorSearchResponse,
  GenerateSlotsRequest,
  PageResponse,
  ScheduleRequest,
  ScheduleResponse,
  SlotResponse,
  SpecializationResponse,
} from '@/types/api'

export interface DoctorSearchParams {
  name?: string
  specialization?: string
  city?: string
  page?: number
  size?: number
}

export function searchDoctors(params: DoctorSearchParams) {
  return unwrap(
    apiClient.get<ApiResponse<PageResponse<DoctorSearchResponse>>>('/v1/doctors/search', {
      params,
    }),
  )
}

export function getDoctorByUuid(doctorUuid: string) {
  return apiClient.get<DoctorProfileResponse>(`/v1/doctors/${doctorUuid}`).then((res) => res.data)
}

export function createDoctorProfile(payload: DoctorProfileRequest) {
  // DoctorController returns the body directly, not wrapped in ApiResponse
  return apiClient
    .post<DoctorProfileResponse>('/v1/doctors', payload)
    .then((res) => res.data)
}

export function getAllDoctorProfiles() {
  return apiClient.get<DoctorProfileResponse[]>('/v1/doctors').then((res) => res.data)
}

export function findDoctorProfileByUserUuid(userUuid: string) {
  return getAllDoctorProfiles().then((doctors) => doctors.find((d) => d.userUuid === userUuid))
}

export function getSpecializations() {
  return apiClient
    .get<SpecializationResponse[]>('/v1/specializations')
    .then((res) => res.data)
}

export function createSchedule(payload: ScheduleRequest) {
  return unwrap(apiClient.post<ApiResponse<ScheduleResponse>>('/v1/schedules', payload))
}

export function getAllSchedules() {
  return unwrap(apiClient.get<ApiResponse<ScheduleResponse[]>>('/v1/schedules'))
}

export function generateSlots(scheduleUuid: string, payload: GenerateSlotsRequest) {
  return unwrap(
    apiClient.post<ApiResponse<SlotResponse[]>>(
      `/doctors/schedules/${scheduleUuid}/generate-slots`,
      payload,
    ),
  )
}

export function getAvailableSlots(doctorUuid: string, page = 0, size = 50) {
  return unwrap(
    apiClient.get<ApiResponse<PageResponse<SlotResponse>>>(
      `/doctors/${doctorUuid}/available-slots`,
      { params: { page, size } },
    ),
  )
}
