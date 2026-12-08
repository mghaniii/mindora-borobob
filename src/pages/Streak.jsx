import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar.jsx'
import Header from '../components/layout/Header.jsx'
import Button from '../components/common/Button.jsx'
import { useAuth } from '../features/auth'
import {
  StreakTodaySession,
  StreakWeekly,
  StreakBanner,
  StreakAchievements,
  useStreakData,
} from '../features/streak'
import { FireIcon } from '../features/streak/components/StreakIcons.jsx'

function StreakSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Memuat streak">
      <div className="h-24 rounded-3xl bg-slate-200 animate-pulse" />
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 h-72 rounded-2xl bg-slate-200 animate-pulse" />
        <div className="lg:col-span-2 h-72 rounded-2xl bg-slate-200 animate-pulse" />
      </div>
      <div className="h-24 rounded-2xl bg-slate-200 animate-pulse" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="h-52 rounded-2xl bg-slate-200 animate-pulse" />
        ))}
      </div>
    </div>
  )
}

function StreakError({ message, onRetry }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-card p-6 flex flex-col items-start gap-3">
      <h1 className="text-lg font-bold text-zinc-900">Streak belum dapat dimuat</h1>
      <p className="text-sm text-gray-600">{message}</p>
      <Button variant="primary" size="sm" onClick={onRetry}>
        Coba lagi
      </Button>
    </div>
  )
}

export default function Streak() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const achievementsRef = useRef(null)
  const { overview, weekly, achievements, isLoading, error, refresh } = useStreakData()

  useEffect(() => {
    if (error?.status === 401) {
      logout()
      navigate('/login', { replace: true })
    }
  }, [error, logout, navigate])

  const scrollToAchievements = () => {
    achievementsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="flex h-screen overflow-hidden bg-surface-bg font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <Header />

        <main className="flex-1 px-6 sm:px-8 pt-4 pb-10 max-w-7xl w-full mx-auto flex flex-col gap-6">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-muted hover:text-primary-dark transition-colors w-fit"
          >
            <span aria-hidden>&larr;</span> Kembali ke Beranda
          </Link>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-text-main text-3xl font-extrabold leading-tight">
                Runtutan Belajar (Streak)
              </h1>
              {overview && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 px-3 py-1.5 text-sm font-bold text-warning">
                  <FireIcon className="w-4 h-4" />
                  Streak Aktif: {overview.streakDays} Hari
                  <FireIcon className="w-4 h-4" />
                </span>
              )}
            </div>
            <p className="text-text-muted text-sm">
              Pertahankan konsistensi harianmu untuk memperkuat jalur sinapsis dan retensi
              matematika.
            </p>
          </div>

          {isLoading && <StreakSkeleton />}

          {!isLoading && error && (
            <StreakError
              message={error.data?.message || error.message || 'Terjadi kesalahan saat memuat data.'}
              onRetry={refresh}
            />
          )}

          {!isLoading && !error && overview && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
                <div className="lg:col-span-3">
                  <StreakTodaySession overview={overview} />
                </div>
                <div className="lg:col-span-2">
                  <StreakWeekly weekly={weekly} freezeCount={overview.freezeCount} />
                </div>
              </div>

              <StreakBanner banner={overview.banner} onViewBadges={scrollToAchievements} />

              <div ref={achievementsRef} className="scroll-mt-24">
                <StreakAchievements items={achievements} />
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  )
}
