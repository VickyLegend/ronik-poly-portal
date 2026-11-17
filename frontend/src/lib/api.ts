// ─── Base API config ───────────────────────────────────────────────────────────

const BASE_URL = 'http://localhost:8000/api'

// ─── Token helpers ─────────────────────────────────────────────────────────────

export const tokens = {
  getAccess:  () => localStorage.getItem('access_token'),
  getRefresh: () => localStorage.getItem('refresh_token'),
  set(access: string, refresh: string) {
    localStorage.setItem('access_token', access)
    localStorage.setItem('refresh_token', refresh)
  },
  clear() {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
  },
}

// ─── Refresh access token ──────────────────────────────────────────────────────

let isRefreshing = false
let refreshQueue: Array<(token: string) => void> = []

async function refreshAccessToken(): Promise<string | null> {
  const refresh = tokens.getRefresh()
  if (!refresh) return null

  if (isRefreshing) {
    // Queue calls that arrive while a refresh is already in flight
    return new Promise((resolve) => {
      refreshQueue.push(resolve)
    })
  }

  isRefreshing = true
  try {
    const res = await fetch(`${BASE_URL}/token/refresh/`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ refresh }),
    })
    if (!res.ok) {
      tokens.clear()
      return null
    }
    const data = await res.json()
    localStorage.setItem('access_token', data.access)
    refreshQueue.forEach((cb) => cb(data.access))
    return data.access
  } finally {
    isRefreshing = false
    refreshQueue = []
  }
}

// ─── Core fetch wrapper ────────────────────────────────────────────────────────

type RequestOptions = Omit<RequestInit, 'body'> & { body?: unknown }

export async function apiFetch<T = unknown>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> {
  const { body, headers = {}, ...rest } = options

  const isFormData = body instanceof FormData

  const buildHeaders = (token?: string | null): HeadersInit => ({
    ...(!isFormData ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(headers as Record<string, string>),
  })

  const makeRequest = (token?: string | null) =>
    fetch(`${BASE_URL}${endpoint}`, {
      ...rest,
      headers: buildHeaders(token),
      body: isFormData ? (body as FormData) : body != null ? JSON.stringify(body) : undefined,
    })

  let res = await makeRequest(tokens.getAccess())

  // 401 → try to refresh once
  if (res.status === 401) {
    const newToken = await refreshAccessToken()
    if (!newToken) {
      // Refresh failed — force logout by dispatching a custom event
      window.dispatchEvent(new Event('auth:logout'))
      throw new ApiError(401, 'Session expired. Please log in again.')
    }
    res = await makeRequest(newToken)
  }

  // Parse response
  const contentType = res.headers.get('content-type') ?? ''
  const data = contentType.includes('application/json') ? await res.json() : await res.text()

  if (!res.ok) {
    throw new ApiError(res.status, extractErrorMessage(data), data)
  }

  return data as T
}

// ─── Error class ──────────────────────────────────────────────────────────────

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public data?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

function extractErrorMessage(data: unknown): string {
  if (typeof data === 'string') return data
  if (typeof data === 'object' && data !== null) {
    // DRF returns { detail: '...' } or { field: ['error'] }
    const d = data as Record<string, unknown>
    if (d.detail) return String(d.detail)
    const firstKey = Object.keys(d)[0]
    if (firstKey) {
      const val = d[firstKey]
      return Array.isArray(val) ? val[0] : String(val)
    }
  }
  return 'An unexpected error occurred.'
}

// ─── Typed endpoint calls ──────────────────────────────────────────────────────

export interface AuthUser {
  id:         number
  email:      string
  first_name: string
  last_name:  string
  role:       'student' | 'staff' | 'admin'
}

export interface LoginResponse {
  user:    AuthUser
  access:  string
  refresh: string
}

export interface RegisterPayload {
  // User
  email:      string
  password:   string
  first_name: string
  last_name:  string
  // StudentProfile
  matric_number:   string
  department:      string
  faculty:         string
  programme:       string
  entry_year:      string
  phone?:          string
  gender?:         string
  state_of_origin?: string
  passport_photo?: File | null
}

export const authApi = {
  login(email: string, password: string) {
    return apiFetch<LoginResponse>('/login/', {
      method: 'POST',
      body:   { email, password },
    })
  },

  register(payload: RegisterPayload) {
    // Use FormData so the passport photo file is included
    const form = new FormData()
    const { passport_photo, ...rest } = payload
    Object.entries(rest).forEach(([k, v]) => {
      if (v != null) form.append(k, String(v))
    })
    if (passport_photo) form.append('passport_photo', passport_photo)
    return apiFetch<LoginResponse>('/register/', { method: 'POST', body: form })
  },

  changePassword(current_password: string, new_password: string, confirm_password: string) {
    return apiFetch('/change-password/', {
      method: 'POST',
      body:   { current_password, new_password, confirm_password },
    })
  },
}

export const studentApi = {
  getProfile() {
    return apiFetch('/student/profile/')
  },
  updateProfile(data: Record<string, unknown>) {
    return apiFetch('/student/profile/', { method: 'PATCH', body: data })
  },
}

export const staffApi = {
  getProfile() {
    return apiFetch('/staff/profile/')
  },
  updateProfile(data: Record<string, unknown>) {
    return apiFetch('/staff/profile/', { method: 'PATCH', body: data })
  },
}
