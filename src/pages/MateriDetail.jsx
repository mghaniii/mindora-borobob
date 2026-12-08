import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar.jsx'
import Header from '../components/layout/Header.jsx'
import { MaterialModuleList, useMaterialDetail } from '../features/materi'
import { ClockIcon, SparkIcon } from '../features/materi/components/ModuleIcons.jsx'
import { useAuth } from '../features/auth'

export default function MateriDetail() {
  const { materialId } = useParams()
  const navigate = useNavigate()
  const { logout } = useAuth()
  const materi = useMaterialDetail(materialId)
  const [actionError, setActionError] = useState('')

  useEffect(() => {
    if (materi.error?.status === 401 || materi.updateError?.status === 401) {
      logout()
      navigate('/login', { replace: true })
    }
  }, [materi.error, materi.updateError, logout, navigate])

  if (materi.status === 'loading') {
    return (
      <div className="flex h-screen overflow-hidden bg-surface-bg font-sans">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
          <Header />
          <main className="flex-1 w-full max-w-5xl mx-auto px-6 sm:px-8 py-8 flex flex-col gap-6" aria-busy="true" aria-label="Menyiapkan materi">
            <div className="h-5 w-48 rounded-full bg-slate-200 animate-pulse" />
            <div className="h-44 rounded-3xl bg-slate-200 animate-pulse" />
            <div className="flex flex-col gap-3">
              {[0, 1, 2].map((item) => (
                <div key={item} className="h-20 rounded-2xl bg-slate-200 animate-pulse" />
              ))}
            </div>
          </main>
        </div>
      </div>
    )
  }

  if (materi.status === 'error') {
    return (
      <div className="min-h-screen bg-surface-bg flex items-center justify-center px-4 font-sans">
        <div className="bg-white shadow-card rounded-3xl p-10 max-w-md w-full flex flex-col items-center text-center gap-5">
          <h1 className="font-sans text-xl font-extrabold text-text-main">Materi Gagal Dimuat</h1>
          <p className="text-sm text-text-muted">
            {materi.error?.data?.message || materi.error?.message || 'Silakan coba lagi.'}
          </p>
          <button
            type="button"
            onClick={materi.retry}
            className="px-5 py-2.5 rounded-full bg-primary text-white text-sm font-bold font-sans hover:bg-primary-dark cursor-pointer"
          >
            Coba Muat Lagi
          </button>
        </div>
      </div>
    )
  }

  if (!materi.detail) return null

  const { material, modules } = materi.detail
  const progressError = actionError || materi.updateError?.data?.message || materi.updateError?.message
  const remainingMinutes = modules.reduce((total, item) => total + (item.completed ? 0 : item.durationMinutes), 0)

  const completeModule = (moduleIndex) => {
    setActionError('')
    materi.completeModule(moduleIndex).catch(() => {})
  }

  return (
    <div className="flex h-screen overflow-hidden bg-surface-bg font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <Header />
        <main className="flex-1 w-full max-w-5xl mx-auto px-6 sm:px-8 py-8 flex flex-col gap-6">
          <nav className="flex items-center gap-2 text-xs font-sans text-slate-500" aria-label="Breadcrumb">
            <Link to="/materi" className="hover:text-primary transition-colors">Materi</Link>
            <span aria-hidden>/</span>
            <span className="text-primary font-semibold">{material.title}</span>
          </nav>

          <section className="bg-white shadow-card rounded-3xl border border-slate-200/80 p-6 sm:p-8 flex flex-col gap-5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-semibold font-sans bg-primary/10 text-primary-dark">
                {material.category}
              </span>
              <span className="text-xs font-medium text-text-subtle">{material.chapter}</span>
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold font-sans text-text-main">{material.title}</h1>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">{material.description}</p>
            </div>

            <div className="flex items-center gap-4 flex-wrap text-sm font-sans">
              <span className="inline-flex items-center gap-1.5 text-text-muted">
                <ClockIcon className="w-4 h-4 text-primary" />
                {material.durationMinutes} menit
              </span>
              <span className="inline-flex items-center gap-1.5 text-text-muted">
                <SparkIcon className="w-4 h-4 text-secondary" />
                {material.xpReward} XP
              </span>
              <span className="inline-flex items-center gap-1.5 text-text-muted">
                <ClockIcon className="w-4 h-4 text-primary" />
                {remainingMinutes} menit tersisa
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-sm font-sans">
                <span className="text-text-muted">Progres pembelajaran</span>
                <span className="font-bold text-primary">{material.progress}%</span>
              </div>
              <progress
                className="w-full h-2.5 rounded-full overflow-hidden [&::-webkit-progress-bar]:bg-slate-100 [&::-webkit-progress-value]:bg-primary [&::-webkit-progress-value]:rounded-full [&::-moz-progress-bar]:bg-primary transition-all duration-300"
                value={material.progress}
                max={100}
              />
              <span className="sr-only">{material.progress}% selesai</span>
              <span className="text-xs text-text-subtle font-sans">
                {material.completedSubtopics} dari {material.totalModules} sub-bab selesai
              </span>
            </div>

            {material.isLocked && (
              <p className="rounded-2xl bg-surface-card p-4 text-sm text-text-muted">
                {material.lockMessage || 'Selesaikan prasyarat materi sebelum melanjutkan.'}
              </p>
            )}

            {progressError && (
              <div className="rounded-2xl bg-wrong p-4 flex items-center justify-between gap-3 text-sm text-danger" role="alert">
                <span>{progressError}</span>
                {!material.isLocked && (
                  <button type="button" onClick={() => completeModule(material.completedSubtopics + 1)} disabled={materi.isUpdating} className="font-bold text-primary hover:text-primary-dark cursor-pointer disabled:opacity-50">
                    Coba lagi
                  </button>
                )}
              </div>
            )}
          </section>

          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-extrabold font-sans text-text-main">Daftar Sub-bab</h2>
              {!material.isLocked && material.completedSubtopics < material.totalModules && (
                <span className="text-xs font-medium text-text-subtle">
                  Selesaikan sub-bab secara berurutan
                </span>
              )}
            </div>

            <MaterialModuleList
              modules={modules}
              completedSubtopics={material.completedSubtopics}
              isLocked={material.isLocked}
              isUpdating={materi.isUpdating}
              onCompleteModule={completeModule}
            />
          </section>
        </main>
      </div>
    </div>
  )
}
