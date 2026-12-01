import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar.jsx'
import Header from '../components/layout/Header.jsx'
import { useAuth } from '../features/auth'
import {
  LatihanDailyStats,
  LatihanFilter,
  LatihanGrid,
  KuisHarianBanner,
  PerformaMatriksCard,
  getFilteredLatihan,
  getLatihanTopicOptions,
  useLatihanData,
} from '../features/latihan'

export default function Latihan() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const latihan = useLatihanData()
  const [activeTopik, setActiveTopik] = useState('all')
  const [sortBy, setSortBy] = useState('rekomendasi')

  useEffect(() => {
    if (latihan.errorStatus === 401) {
      logout()
      navigate('/login', { replace: true })
    }
  }, [latihan.errorStatus, logout, navigate])

  const topicOptions = useMemo(
    () => getLatihanTopicOptions(latihan.items),
    [latihan.items],
  )
  const activeTopic = topicOptions.find((topic) => topic.id === activeTopik)
  const selectedTopik = activeTopik !== 'all' && !activeTopic ? 'all' : activeTopik
  const filteredLatihan = useMemo(
    () => getFilteredLatihan({ items: latihan.items, activeTopik: selectedTopik, sortBy }),
    [latihan.items, selectedTopik, sortBy],
  )
  const dailyQuiz = latihan.items.find((item) => item.exerciseType === 'kuis_harian') || null
  const selfPractice = latihan.items.find((item) => item.exerciseType === 'latihan') || null
  const phase = latihan.items[0]?.phase || ''

  const handleAction = (item) => {
    navigate(`/latihan/${encodeURIComponent(item.id)}`)
  }

  const handleStartDailyQuiz = () => {
    if (dailyQuiz) handleAction(dailyQuiz)
  }

  const handleStartSelfPractice = () => {
    if (selfPractice) handleAction(selfPractice)
  }

  return (
    <div className="flex h-screen overflow-hidden bg-surface-bg font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <Header />

        <main className="flex-1 px-6 sm:px-8 pt-4 sm:pt-0 pb-8 max-w-7xl w-full mx-auto flex flex-col gap-6">
          <LatihanDailyStats
            stats={latihan.dailyStats}
            isLoading={latihan.status === 'loading'}
            onStartSelfPractice={handleStartSelfPractice}
            canStartSelfPractice={latihan.status === 'ready' && Boolean(selfPractice)}
          />

          <LatihanFilter
            activeTopik={selectedTopik}
            onSelectTopik={setActiveTopik}
            sortBy={sortBy}
            onSortChange={setSortBy}
            topicOptions={topicOptions}
            phase={phase}
            title={selectedTopik === 'all'
              ? 'Latihan & Penguatan Konsep'
              : `Latihan & Penguatan Konsep ${activeTopic?.label || ''}`}
          />

          {latihan.status === 'loading' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6" aria-label="Memuat latihan">
              {Array.from({ length: 4 }, (_, index) => (
                <div key={index} className="h-56 rounded-3xl bg-white shadow-card border border-slate-200/70 animate-pulse" />
              ))}
            </div>
          )}

          {latihan.status === 'error' && (
            <div className="rounded-3xl bg-white shadow-card border border-slate-200/80 p-8 flex flex-col items-center gap-4 text-center" role="alert">
              <h2 className="text-lg font-bold font-sans text-text-main">Latihan gagal dimuat</h2>
              <p className="text-sm text-text-muted">
                {latihan.error?.data?.message || latihan.error?.message || 'Silakan coba lagi.'}
              </p>
              <button
                type="button"
                onClick={latihan.retry}
                className="px-5 py-2.5 rounded-full bg-primary text-white text-sm font-bold font-sans hover:bg-primary-dark cursor-pointer"
              >
                Coba Muat Lagi
              </button>
            </div>
          )}

          {latihan.status === 'ready' && (
            <>
              <LatihanGrid items={filteredLatihan} onAction={handleAction} />

              {dailyQuiz && (
                <KuisHarianBanner
                  badge="Kuis Adaptif Harian"
                  meta={`${dailyQuiz.questionsCount} Soal • Estimasi ${dailyQuiz.durationMinutes} Menit`}
                  title={`Siap Evaluasi Pemahaman? Lanjut ke ${dailyQuiz.title}`}
                  actionLabel="Mulai Kuis Sekarang"
                  onStartQuiz={handleStartDailyQuiz}
                />
              )}

              <PerformaMatriksCard performance={latihan.performance} />
            </>
          )}

          <footer className="w-full pt-6 pb-4 flex items-center justify-center gap-2 text-xs font-sans text-slate-500">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            <span>Keamanan data belajarmu terjamin sepenuhnya.</span>
          </footer>
        </main>
      </div>
    </div>
  )
}
