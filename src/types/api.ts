// Types mirror backend DTOs in com.bookmydoct.* exactly. Keep field names in sync with the Java classes.

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

export interface PageResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  number: number
  size: number
  first: boolean
  last: boolean
}

// ---------- auth ----------

export type Role = 'PATIENT' | 'DOCTOR' | 'ADMIN'

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  uuid: string
  email: string
  role: Role
  message: string
}

export interface RegisterPatientRequest {
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  password: string
}

export interface RegisterDoctorRequest {
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  password: string
}

export interface VerifyAccountRequest {
  email: string
  emailOtp: string
  mobileNumber: string
  mobileOtp: string
}

export interface ResendOtpRequest {
  email: string
  mobileNumber: string
}

export interface UserProfileResponse {
  uuid: string
  firstName: string
  lastName: string
  hasProfileImage: boolean
  profileImageUrl: string
  email: string
  phoneNumber: string
  role: Role
  status: string
  createdAt: string
}

// ---------- patient ----------

export type Gender = 'MALE' | 'FEMALE' | 'OTHER'

export interface PatientProfileRequest {
  userUuid: string
  gender: Gender
  age: number
  address: string
  bloodGroup: string
}

export interface PatientProfileResponse {
  uuid: string
  userUuid: string
  patientName: string
  gender: Gender
  age: number
  address: string
  bloodGroup: string
}

// ---------- doctor ----------

export type ConsultationMode = 'IN_PERSON' | 'ONLINE' | 'BOTH'
export type VerificationStatus = 'PENDING' | 'APPROVED' | 'REJECTED'

export interface SpecializationResponse {
  specializationUuid: string
  code: string
  name: string
  description: string
  active: boolean
}

export interface DoctorProfileRequest {
  userUuid: string
  specializationUuid: string
  experienceYears: number
  consultationFee: number
  licenseNumber: string
  clinicName: string
  address: string
  city: string
  state: string
  pincode: string
  consultationMode: ConsultationMode
}

export interface DoctorProfileResponse {
  doctorUuid: string
  userUuid: string
  doctorName: string
  specializationUuid: string
  specializationCode: string
  specializationName: string
  experienceYears: number
  consultationFee: number
  averageRating: number
  totalReviews: number
  licenseNumber: string
  clinicName: string
  address: string
  city: string
  state: string
  pincode: string
  consultationMode: ConsultationMode
  verificationStatus: VerificationStatus
}

export interface DoctorSearchResponse {
  uuid: string
  firstName: string
  lastName: string
  specializationName: string
  experienceYears: number
  consultationFee: number
  averageRating: number
  totalReviews: number
  clinicName: string
  city: string
  consultationMode: string
  verificationStatus: string
}

// ---------- schedule / slots ----------

export type DayOfWeek =
  | 'MONDAY'
  | 'TUESDAY'
  | 'WEDNESDAY'
  | 'THURSDAY'
  | 'FRIDAY'
  | 'SATURDAY'
  | 'SUNDAY'

export interface ScheduleRequest {
  doctorUuid: string
  dayOfWeek: DayOfWeek
  startTime: string
  endTime: string
  slotDurationInMinutes: number
}

export interface ScheduleResponse {
  uuid: string
  doctorUuid: string
  doctorName: string
  dayOfWeek: DayOfWeek
  startTime: string
  endTime: string
  slotDurationInMinutes: number
  active: boolean
}

export interface GenerateSlotsRequest {
  startDate: string
  endDate: string
}

export type SlotStatus = 'AVAILABLE' | 'LOCKED' | 'BOOKED' | 'BLOCKED' | 'EXPIRED'

export interface SlotResponse {
  uuid: string
  doctorUuid: string
  doctorName: string
  scheduleUuid: string
  slotDate: string
  startTime: string
  endTime: string
  status: SlotStatus
}

// ---------- appointments ----------

export type AppointmentStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'REJECTED'
  | 'CANCELLED'
  | 'COMPLETED'
  | 'RESCHEDULED'

export interface CreateAppointmentRequest {
  patientUuid: string
  slotUuid: string
}

export interface AppointmentResponse {
  appointmentUuid: string
  appointmentReference: string
  patientUuid: string
  patientName: string
  doctorUuid: string
  doctorName: string
  slotUuid: string
  slotDate: string
  startTime: string
  endTime: string
  status: AppointmentStatus
}
