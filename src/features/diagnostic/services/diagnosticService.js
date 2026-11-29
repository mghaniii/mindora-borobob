import { api } from '../../../services/api'

export const ACTIVITY_CATEGORIES = [
  { id: 'all', label: 'Semua Aktivitas' },
  { id: 'Kuis Harian', label: 'Kuis Harian' },
  { id: 'Tes Diagnostik', label: 'Tes Diagnostik' },
  { id: 'Latihan Mandiri', label: 'Latihan Mandiri' },
]

export const getDiagnosticQuestions = async () => {
  const response = await api.get('/diagnostic/questions')
  return response.data
}

export const submitDiagnostic = async (payload) => {
  const response = await api.post('/diagnostic/submit', payload)
  return response.data
}

export const getDiagnosticSummary = async () => {
  const response = await api.get('/diagnostic/summary')
  return response.data
}

export const getTopicMastery = async () => {
  const response = await api.get('/diagnostic/topic-mastery')
  return response.data
}

export const getActivities = async ({ page = 1, category = 'all' } = {}) => {
  const response = await api.get('/diagnostic/activities', {
    params: { page, category },
  })
  return response.data
}
