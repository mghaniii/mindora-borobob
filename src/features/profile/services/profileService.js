import { api } from '../../../services/api'

export const fetchProfile = async (options) => {
  const response = await api.get('/profile', options)
  return response.data
}

export const fetchDiagnosticSummary = (options) => api.get('/diagnostic/summary', options)

export const patchProfile = async (values) => {
  const response = await api.patch('/profile', values)
  return response.data.user
}

export const patchPreferences = async (values) => {
  const response = await api.patch('/profile/preferences', values)
  return response.data.user
}
