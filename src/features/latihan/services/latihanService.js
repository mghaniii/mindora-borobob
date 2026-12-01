import { api } from '../../../services/api.js'

export const SORT_OPTIONS = [
  { value: 'rekomendasi', label: 'Rekomendasi Pintar' },
  { value: 'terbaru', label: 'Latihan Terbaru' },
  { value: 'xp', label: 'XP Tertinggi' },
  { value: 'durasi', label: 'Durasi Tersingkat' },
]

const ACTION_BY_ICON = {
  'matrix-determinant': { label: 'Mulai Drill', variant: 'drill', icon: 'play' },
  'chart-trend': { label: 'Tantangan', variant: 'challenge', icon: 'external-link' },
  'warning-refresh': { label: 'Perbaiki', variant: 'neutral', icon: 'refresh' },
}

export function mapLatihanCatalogItem(item) {
  return {
    ...item,
    topikId: item.topicSlug,
    questionsCount: Number(item.questionsCount) || 0,
    durationMinutes: Number(item.durationMinutes) || 0,
    xpReward: item.xpReward === null || item.xpReward === undefined
      ? null
      : Number(item.xpReward),
    actionButton: ACTION_BY_ICON[item.iconType] || {
      label: 'Kerjakan',
      variant: 'primary',
      icon: 'arrow-right',
    },
  }
}

export async function fetchLatihanCatalog(options) {
  const response = await api.get('/latihan/catalog', options)
  return response.data.map(mapLatihanCatalogItem)
}

export async function fetchLatihanDailyStats(options) {
  const response = await api.get('/latihan/daily-stats', options)
  return response.data
}

export async function fetchLatihanPerformance(options) {
  const response = await api.get('/latihan/performance', options)
  return response.data
}

export function getLatihanTopicOptions(items) {
  const topics = new Map()
  items.forEach((item) => {
    if (item.topicSlug && !topics.has(item.topicSlug)) {
      topics.set(item.topicSlug, { id: item.topicSlug, label: item.topicLabel })
    }
  })
  return [
    { id: 'all', label: 'Semua Topik SMA 11' },
    ...Array.from(topics.values()),
  ]
}

export function getFilteredLatihan({ items = [], activeTopik = 'all', sortBy = 'rekomendasi' }) {
  const result = items.filter((item) => (
    item.exerciseType === 'latihan' && (activeTopik === 'all' || item.topicSlug === activeTopik)
  ))

  if (sortBy === 'terbaru') {
    result.sort((a, b) => {
      const dateDifference = new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      return dateDifference || a.id.localeCompare(b.id, undefined, { numeric: true })
    })
  } else if (sortBy === 'xp') {
    result.sort((a, b) => (b.xpReward ?? -1) - (a.xpReward ?? -1))
  } else if (sortBy === 'durasi') {
    result.sort((a, b) => a.durationMinutes - b.durationMinutes)
  }

  return result
}

const formatDuration = (totalSeconds) => {
  const seconds = Math.max(0, Math.round(totalSeconds))
  if (seconds < 60) return `${seconds} detik`
  const minutes = Math.floor(seconds / 60)
  const remainder = seconds % 60
  return remainder > 0 ? `${minutes}m ${remainder}d` : `${minutes} menit`
}

export function buildLatihanPerformance(rows) {
  const totalQuestions = rows.reduce((total, row) => total + Number(row.totalQuestions || 0), 0)
  const correctQuestions = rows.reduce((total, row) => total + Number(row.correctQuestions || 0), 0)
  const attemptCount = rows.reduce((total, row) => total + Number(row.attemptCount || 0), 0)
  const answeredCount = rows.reduce((total, row) => total + Number(row.answeredCount || 0), 0)
  const totalTimeSpentSeconds = rows.reduce((total, row) => (
    total + Number(row.totalTimeSpentSeconds || 0)
  ), 0)
  const averageSeconds = answeredCount > 0 ? totalTimeSpentSeconds / answeredCount : null
  const accuracy = totalQuestions > 0 ? Math.round((correctQuestions / totalQuestions) * 100) : null
  const readiness = accuracy === null
    ? null
    : accuracy >= 80
      ? 'Siap'
      : accuracy >= 60
        ? 'Cukup Siap'
        : 'Perlu Latihan'

  return {
    title: 'Performa Latihan',
    accuracy: {
      label: 'Rata-Rata Akurasi',
      value: accuracy === null ? '—' : `${accuracy}%`,
      detail: totalQuestions > 0 ? `${correctQuestions}/${totalQuestions} jawaban benar` : 'Belum ada attempt selesai',
    },
    speed: {
      label: 'Kecepatan Rata-Rata',
      value: averageSeconds === null ? '—' : formatDuration(averageSeconds),
      unit: '/ soal',
    },
    readiness: {
      label: 'Kesiapan Latihan',
      value: readiness || '—',
      detail: attemptCount > 0 ? `${attemptCount} attempt selesai` : 'Belum ada attempt selesai',
    },
  }
}

export async function fetchKuisConfig(itemId, options) {
  const response = await api.get(`/latihan/${encodeURIComponent(itemId)}/kuis`, options)
  return response.data
}

export async function submitLatihan(itemId, payload) {
  const response = await api.post(
    `/latihan/${encodeURIComponent(itemId)}/kuis/submit`,
    payload,
  )
  return response.data
}
