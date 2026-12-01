import { api, ApiError } from '../../services/api'

const TOKEN_KEY = 'auth_token'
const LEGACY_KEYS = [
  'mindora_session',
  'mindora_users',
  'mindora_reset_request',
  'mindora_diagnostic_results',
  'mindora_preferences',
  'mindora_learning_stats',
  'mindora_profile_extras',
]

export function purgeLegacyPersonalData() {
  LEGACY_KEYS.forEach((key) => localStorage.removeItem(key))
}

export function hasAuthToken() {
  return Boolean(localStorage.getItem(TOKEN_KEY))
}

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase()
}

function persistSession({ token, user }) {
  purgeLegacyPersonalData()
  localStorage.setItem(TOKEN_KEY, token)
  return user
}

function errorMessage(error, fallback) {
  return error instanceof ApiError
    ? error.data?.message || fallback
    : fallback
}

export async function bootstrapSession({ signal } = {}) {
  const response = await api.get('/auth/me', { signal })
  purgeLegacyPersonalData()
  return response.user
}

export async function login({ email, password }) {
  try {
    const data = await api.post('/auth/login', {
      email: normalizeEmail(email),
      password,
    })
    return { ok: true, user: persistSession(data) }
  } catch (error) {
    return {
      ok: false,
      error: error?.status === 401
        ? 'Email atau password salah.'
        : errorMessage(error, 'Tidak dapat terhubung ke server. Coba lagi sebentar.'),
    }
  }
}

export async function register({ name, email, password }) {
  try {
    const data = await api.post('/auth/register', {
      name: String(name || '').trim().replace(/\s+/g, ' '),
      email: normalizeEmail(email),
      password,
    })
    return { ok: true, user: persistSession(data) }
  } catch (error) {
    const field = error?.data?.field
    const message = errorMessage(error, 'Registrasi gagal. Coba lagi.')
    return field
      ? { ok: false, field, error: message }
      : { ok: false, error: message }
  }
}

export function logout() {
  purgeLegacyPersonalData()
  localStorage.removeItem(TOKEN_KEY)
}

export async function changePassword({ currentPassword, newPassword }) {
  try {
    const data = await api.post('/auth/change-password', {
      currentPassword,
      newPassword,
    })
    const user = persistSession(data)
    return { ok: true, user }
  } catch (error) {
    return {
      ok: false,
      error: errorMessage(error, 'Password gagal diperbarui. Coba lagi.'),
    }
  }
}

export async function requestPasswordReset({ email }) {
  try {
    const response = await api.post('/auth/forgot-password', {
      email: normalizeEmail(email),
    })
    return { ok: true, message: response.message }
  } catch (error) {
    return {
      ok: false,
      error: errorMessage(error, 'Permintaan reset gagal. Coba lagi sebentar.'),
    }
  }
}

export async function completePasswordReset({ token, password }) {
  try {
    await api.post('/auth/reset-password', { token, password })
    return { ok: true }
  } catch (error) {
    return {
      ok: false,
      expired: error?.status === 400,
      error: errorMessage(error, 'Password gagal direset. Coba lagi.'),
    }
  }
}
