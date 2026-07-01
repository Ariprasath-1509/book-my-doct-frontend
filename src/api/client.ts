import axios from 'axios'

// No default Content-Type here: axios sets 'application/json' automatically for
// plain object bodies, and the browser sets 'multipart/form-data; boundary=...'
// automatically for FormData bodies. A hardcoded default would override the
// FormData case and break multipart requests (e.g. doctor/patient registration).
// In dev, Vite proxy rewrites /api → http://localhost:8081/api.
// In production (Vercel), VITE_API_BASE_URL must be set to the Render backend URL
// e.g. https://book-my-doct.onrender.com/api
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
})

export function unwrap<T>(promise: Promise<{ data: { data: T } }>): Promise<T> {
  return promise.then((res) => res.data.data)
}
