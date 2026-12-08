import { api } from '../../../services/api'

/**
 * Mock data sementara.
 * Endpoint /streak/* belum tersedia di backend, jadi service mengembalikan
 * data ini saat panggilan API gagal. Ganti/hapus saat endpoint siap.
 */
const MOCK_OVERVIEW = {
  streakDays: 14,
  dailyTarget: {
    spentMinutes: 14,
    totalMinutes: 20,
  },
  remainingMinutes: 6,
  freezeCount: 1,
  freezeActive: true,
  banner: {
    headline: 'Runtutan Aman & Target Tercapai!',
    xp: 50,
    subtext: 'Konsistensimu 14 hari melampaui 92% pembelajar matematika minggu ini.',
  },
}

const MOCK_WEEKLY = {
  weekLabel: '24 - 30 Mar',
  days: [
    { dayLabel: 'Sen', date: '24', status: 'active' },
    { dayLabel: 'Sel', date: '25', status: 'active' },
    { dayLabel: 'Rab', date: '26', status: 'active' },
    { dayLabel: 'Kam', date: '27', status: 'freeze' },
    { dayLabel: 'Jum', date: '28', status: 'active' },
    { dayLabel: 'Sab', date: '29', status: 'active' },
    { dayLabel: 'Min', date: '30', status: 'today' },
  ],
}

const MOCK_ACHIEVEMENTS = [
  {
    id: 'streak-7',
    title: '7 Hari Konsisten',
    description: 'Membentuk kebiasaan belajar harian tanpa bolong.',
    icon: 'medal',
    status: 'unlocked',
    achievedLabel: 'Tercapai pada 21 Mar',
    progressPct: 100,
  },
  {
    id: 'streak-14',
    title: '14 Hari Tangguh',
    description: 'Ketahanan sinapsis matematika dua pekan penuh.',
    icon: 'trophy',
    status: 'active',
    achievedLabel: 'Tercapai Hari Ini',
    progressPct: 100,
  },
  {
    id: 'streak-21',
    title: '21 Hari Fokus',
    description: 'Kekuatan neuroplastisitas terstruktur terbentuk alami.',
    icon: 'brain',
    status: 'locked',
    currentDays: 14,
    targetDays: 21,
    progressPct: 67,
    remainingLabel: 'Sisa 7 hari lagi',
  },
  {
    id: 'streak-30',
    title: '30 Hari Juara',
    description: 'Penguasaan disiplin belajar sebulan penuh.',
    icon: 'crown',
    status: 'locked',
    currentDays: 14,
    targetDays: 30,
    progressPct: 47,
    remainingLabel: 'Sisa 16 hari lagi',
  },
]

const getStreakData = async (path, fallback) => {
  try {
    const response = await api.get(path)
    return response.data
  } catch {
    return fallback
  }
}

export const getStreakOverview = () => getStreakData('/streak/overview', MOCK_OVERVIEW)
export const getStreakWeekly = () => getStreakData('/streak/weekly', MOCK_WEEKLY)
export const getStreakAchievements = () => getStreakData('/streak/achievements', MOCK_ACHIEVEMENTS)
