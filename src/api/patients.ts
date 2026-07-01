import { apiClient } from './client'
import type { PatientProfileRequest, PatientProfileResponse } from '@/types/api'

// PatientProfileController returns the body directly, not wrapped in ApiResponse

export function createPatientProfile(payload: PatientProfileRequest) {
  return apiClient.post<PatientProfileResponse>('/v1/patients', payload).then((res) => res.data)
}

export function getPatientByUuid(uuid: string) {
  return apiClient
    .get<PatientProfileResponse>(`/v1/patients/${uuid}`)
    .then((res) => res.data)
}

export function getAllPatients() {
  return apiClient.get<PatientProfileResponse[]>('/v1/patients').then((res) => res.data)
}

export function findPatientProfileByUserUuid(userUuid: string) {
  return getAllPatients().then((patients) => patients.find((p) => p.userUuid === userUuid))
}
