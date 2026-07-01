import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Role } from '@/types/api'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Backend sends `LoginResponse.role` as the Role entity's display name
 * (e.g. "Patient", "Doctor"), not the role code ("PATIENT", "DOCTOR").
 * Normalize to the uppercase code form used throughout the frontend.
 */
export function normalizeRole(role: string): Role {
  return role.trim().toUpperCase() as Role
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function formatTime(timeStr: string): string {
  // backend sends "HH:mm:ss" (LocalTime)
  return timeStr.slice(0, 5)
}
