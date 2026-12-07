import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth'
import { useLearningLevel } from '../features/dashboard'
import { useProfileData } from '../features/profile/hooks/useProfileData'
import {
  EditProfileModal,
  ChangePasswordModal,
  DailyGoalModal,
  ReminderModal,
  ReportModal,
} from '../features/profile/ProfileModals'
import {
  PencilIcon,
  ShareIcon,
  BoltIcon,
  FlameIcon,
  TargetIcon,
  SlidersIcon,
  TimerIcon,
  BellIcon,
  ShieldIcon,
  LogoutIcon,
  ChartIcon,
  BadgeCheckIcon,
  RefreshIcon,
  ArrowRightIcon,
  GraduationIcon,
  HomeIcon,
  SparklesIcon,
  LockIcon,
} from '../features/profile/ProfileIcons'
import { Sidebar } from '../components/layout/Sidebar'
import { ProfileHeader } from '../features/profile/ProfileHeader'

function getInitials(name) {
  return (
    String(name || '')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join('') || '?'
  )
}

function domainLabel(percent) {
  if (percent >= 90) return { text: 'Kuat', strong: true }
  if (percent >= 80) return { text: 'Baik', strong: true }
  return { text: 'Perlu Latihan', strong: false }
}

const card = 'rounded bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)]'
const row = 'flex items-center justify-between gap-4 rounded-sm bg-[#EDF3F5]'
const linkBtn =
  'cursor-pointer text-[13px] leading-5 font-semibold text-primary hover:text-primary-dark'

export default function Profile() {
  const { isLoggedIn } = useAuth()

  if (!isLoggedIn) return <Navigate to="/login" replace />

  return <ProfileContent />
}

function ProfileContent() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const {
    profile,
    diagnostic,
    stats,
    status,
    error,
    retry,
    updateProfile,
    updatePreferences,
  } = useProfileData()
  const { level: learningLevel, isLoading: isLevelLoading } = useLearningLevel()
  const [modal, setModal] = useState(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')

  const currentUser = profile?.user ?? user
  const extras = {
    bio: currentUser?.bio ?? '',
    dailyGoalTarget: currentUser?.dailyGoalTarget ?? 8,
    dailyGoalMinutes: Number.isFinite(currentUser?.dailyGoalMinutes)
      ? currentUser.dailyGoalMinutes
      : 20,
    reminderEnabled: Boolean(currentUser?.reminderEnabled),
    reminderTime: currentUser?.reminderTime || '19:00',
  }
  const level = learningLevel?.level ?? null
  const levelTitle = learningLevel?.title ?? null
  const hasPassword = Boolean(currentUser?.hasPassword)
  const accuracyPercent = stats?.accuracyPercent
  const hasAccuracy = Number.isFinite(accuracyPercent)

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 3500)
    return () => clearTimeout(timer)
  }, [notice])

  const closeModal = () => setModal(null)
  const handleSaved = (message) => {
    setNotice(message)
    closeModal()
  }

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const summary = [
    `Rapor Mindora - ${currentUser.name}`,
    `Kelas: ${currentUser.kelas || 'Belum diatur'}`,
    '',
    `Total XP: ${stats ? stats.totalXp.toLocaleString('id-ID') : 'Belum tersedia'}`,
    `Streak belajar: ${stats ? `${stats.streakDays} hari` : 'Belum tersedia'}`,
    `Akurasi latihan: ${hasAccuracy ? `${accuracyPercent}%` : 'Belum ada data'}`,
    `Latihan selesai: ${stats ? stats.totalAttempts : 'Belum tersedia'}`,
    '',
    diagnostic
      ? `Tes diagnostik: ${diagnostic.score}/100 (${diagnostic.readiness})\n` +
        `Jawaban benar: ${diagnostic.correctCount}/${diagnostic.totalQuestions}\n` +
        diagnostic.domains.map((domain) => `- ${domain.label}: ${domain.percent}%`).join('\n')
      : currentUser.hasCompletedDiagnostic
        ? 'Tes diagnostik: sudah dikerjakan (rincian belum tersedia).'
        : 'Tes diagnostik: belum dikerjakan.',
  ].join('\n')

  const statItems = [
    {
      icon: <BoltIcon size={16} />,
      value: stats ? stats.totalXp.toLocaleString('en-US') : '—',
      label: 'Total XP',
      tint: 'bg-[#E4DFFF] text-primary',
    },
    {
      icon: <FlameIcon size={16} />,
      value: stats ? `${stats.streakDays} Hari` : '—',
      label: 'Streak Belajar',
      tint: 'bg-[#FFE3CC] text-[#E07B1A]',
    },
    {
      icon: <TargetIcon size={16} />,
      value: hasAccuracy ? `${accuracyPercent}%` : '—',
      label: 'Akurasi Soal',
      tint: 'bg-[#E4DFFF] text-primary',
    },
    {
      icon: <ChartIcon size={16} />,
      value: stats ? String(stats.totalAttempts) : '—',
      label: 'Latihan Selesai',
      tint: 'bg-[#FFE3CC] text-[#E07B1A]',
    },
  ]

  const hasDiagnostic = currentUser.hasCompletedDiagnostic || Boolean(diagnostic)

  return (
    <div className="flex h-screen overflow-hidden bg-surface-bg font-sans text-(color:--color-shadow)">
      <Sidebar />

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Tutup menu navigasi"
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/40"
          />
          <div className="relative z-10 h-full">
            <Sidebar className="flex! h-full w-72 max-w-[82vw]" />
          </div>
        </div>
      )}

      <div className="flex h-screen min-w-0 flex-1 flex-col overflow-y-auto">
        <ProfileHeader
          name={currentUser.name}
          grade={currentUser.kelas}
          onOpenMenu={() => setIsMobileMenuOpen(true)}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-2 pb-10 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2.5 text-[13px] leading-5">
            <Link to="/dashboard" className="flex items-center gap-1.5 hover:text-primary">
              <HomeIcon size={16} /> Beranda
            </Link>
            <span className="text-text-muted">/</span>
            <span className="font-medium text-primary">Profil Siswa</span>
          </nav>

          <div className="mt-1 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-rubik text-2xl leading-tight font-bold tracking-tight text-[#161D1F] sm:text-[28px] lg:text-[32px] lg:leading-10">
                Profil Siswa
              </h1>
              <p className="mt-1.5 text-[13px] leading-5">
                Kelola akun, preferensi belajar adaptif, dan ringkasan capaian matematikanmu.
              </p>
            </div>
            <div className="flex w-full flex-wrap gap-3 sm:w-auto">
              <button
                type="button"
                onClick={() => setModal('edit')}
                className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white px-5 text-sm font-semibold text-primary shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:bg-[#F1EEFF] sm:flex-initial"
              >
                <PencilIcon size={16} /> Edit Profil
              </button>
              <button
                type="button"
                onClick={() => setModal('report')}
                className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#FFA048] px-5 text-sm font-semibold text-white hover:brightness-95 sm:flex-initial"
              >
                <ShareIcon size={16} /> Bagikan Rapor
              </button>
            </div>
          </div>

          {status === 'loading' && (
            <output className="mt-4 block text-sm text-text-muted">Memuat data profil...</output>
          )}

          {status === 'error' && (
            <div role="alert" className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-wrong px-4 py-3 text-sm text-text-main">
              <span>{error}</span>
              <button type="button" onClick={retry} className="font-semibold text-primary-dark">Coba lagi</button>
            </div>
          )}

          {notice && (
            <output
              className="mt-4 block rounded-xl bg-[#E6F4EA] px-4 py-3 text-sm font-medium text-[#1E4620]"
            >
              {notice}
            </output>
          )}

          <section className={`${card} mt-6 flex flex-col gap-6 p-5 sm:p-6 lg:p-8 xl:flex-row xl:items-center xl:justify-between`}>
            <div className="flex min-w-0 flex-1 flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
              <div className="relative h-20 w-20 shrink-0 sm:h-24 sm:w-24 lg:h-[110px] lg:w-[110px]">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-primary/10 font-rubik text-2xl font-bold text-primary ring-4 ring-[#E4DFFF] sm:text-3xl lg:text-4xl">
                  {getInitials(currentUser.name)}
                </div>
                <span className="absolute -right-1 -bottom-1 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 text-[11px] leading-4 font-bold whitespace-nowrap text-white ring-2 ring-white">
                  <SparklesIcon size={12} /> {isLevelLoading ? 'Memuat level' : `Lvl ${level ?? '-'}`}
                </span>
              </div>

              <div className="min-w-0 flex-1 max-w-xl">
                <h2 className="font-rubik text-xl leading-7 font-semibold text-[#161D1F] sm:text-2xl sm:leading-8">
                  {currentUser.name}
                </h2>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF3F5] px-3 py-0.5 text-xs leading-4">
                    <GraduationIcon size={14} className="text-primary" /> {currentUser.kelas || 'Kelas belum diatur'}
                  </span>
                  {levelTitle && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF3F5] px-3 py-0.5 text-xs leading-4 font-medium text-[#474554]">
                      <SparklesIcon size={13} className="text-[#E07B1A]" /> {levelTitle}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm leading-[22px] text-[#474554] italic">
                  {extras.bio ? `“${extras.bio}”` : 'Belum ada deskripsi diri.'}
                </p>
              </div>
            </div>

            <div className="w-full rounded-sm bg-[#E8EFF1] p-3 sm:p-4 xl:w-auto">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                {statItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex min-h-[108px] flex-col items-center justify-center rounded-sm bg-white px-2.5 py-3 text-center xl:min-w-[92px]"
                  >
                    <span className={`flex h-8 w-8 items-center justify-center rounded-full ${item.tint}`}>
                      {item.icon}
                    </span>
                    <span className="mt-2 font-rubik text-lg leading-7 font-medium whitespace-nowrap sm:text-xl">
                      {item.value}
                    </span>
                    <span className="text-xs leading-4 text-[#474554]">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:mt-8 lg:grid-cols-[7fr_10fr] xl:gap-8">
            <div className="flex flex-col gap-6">
              <section className={`${card} p-5 sm:p-6`}>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E4DFFF] text-primary">
                    <SlidersIcon size={18} />
                  </span>
                  <div>
                    <h2 className="font-rubik text-lg leading-7 font-medium">Preferensi Belajar</h2>
                    <p className="text-xs leading-4 font-medium text-[#474554]">
                      Kustomisasi ritme dan model adaptif
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-4">
                  <div className={`${row} px-3.5 py-3.5`}>
                    <div className="flex items-center gap-3">
                      <TimerIcon size={20} className="shrink-0 text-primary" />
                      <div>
                        <p className="text-[13px] leading-5 font-medium">Target Belajar Harian</p>
                        <p className="text-[11px] leading-4 text-[#474554]">
                          {Number.isFinite(extras.dailyGoalMinutes) ? `${extras.dailyGoalMinutes} menit / hari` : '—'}
                        </p>
                      </div>
                    </div>
                    <button type="button" onClick={() => setModal('goal')} className={linkBtn}>
                      Ubah
                    </button>
                  </div>

                  <div className={`${row} px-3.5 py-3.5`}>
                    <div className="flex items-center gap-3">
                      <BellIcon size={20} className="shrink-0 text-primary" />
                      <div>
                        <p className="text-[13px] leading-5 font-medium">Notifikasi Pengingat</p>
                        <p className="text-[11px] leading-4 text-[#474554]">
                          {extras.reminderEnabled
                            ? `Setiap hari pukul ${extras.reminderTime} WIB`
                            : 'Dimatikan'}
                        </p>
                      </div>
                    </div>
                    <button type="button" onClick={() => setModal('reminder')} className={linkBtn}>
                      Ubah
                    </button>
                  </div>
                </div>
              </section>

              <section className={`${card} p-5 sm:p-6`}>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8EFF1]">
                    <ShieldIcon size={18} />
                  </span>
                  <div>
                    <h2 className="font-rubik text-lg leading-7 font-medium">Akun &amp; Keamanan</h2>
                    <p className="text-xs leading-4 font-medium text-[#474554]">
                      Akses kredensial siswa terdaftar
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-4">
                  <div className="rounded-sm bg-[#EDF3F5] px-3 py-3">
                    <p className="text-[11px] leading-4 font-semibold text-[#474554]">Email Terdaftar</p>
                    <p className="mt-1 text-sm leading-5 break-all">{currentUser.email}</p>
                  </div>

                  <div className={`${row} px-3 py-3`}>
                    <div>
                      <p className="text-[11px] leading-4 font-semibold text-[#474554]">Kata Sandi</p>
                      {hasPassword ? (
                        <p className="text-sm leading-5 tracking-[0.25em]">••••••••••••</p>
                      ) : (
                        <p className="text-sm leading-5 text-[#474554]">Belum diatur</p>
                      )}
                    </div>
                    {hasPassword ? (
                      <button type="button" onClick={() => setModal('password')} className={linkBtn}>
                        Ubah Sandi
                      </button>
                    ) : (
                      <Link to="/create-password" className={linkBtn}>
                        Buat Sandi
                      </Link>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-2 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#FDE8E8] text-[13px] font-semibold text-[#BA1A1A] hover:bg-[#FBD5D5]"
                  >
                    <LogoutIcon size={18} /> Keluar dari Akun
                  </button>
                </div>
              </section>
            </div>

            <section className={`${card} p-5 sm:p-6 lg:p-7`}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E4DFFF] text-primary">
                    <ChartIcon size={18} />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-rubik text-lg leading-[25px] font-medium">
                      Hasil Tes Diagnostik Matematika
                    </h2>
                    <p className="mt-1 text-xs leading-4 font-medium text-[#474554]">
                      Evaluasi domain kompetensi Kurikulum Merdeka
                    </p>
                  </div>
                </div>
                {diagnostic && (
                  <span className="inline-flex w-fit max-w-full shrink-0 items-center gap-2 rounded-3xl bg-[#FFDFC0] px-4 py-1.5 text-[13px] leading-[18px] font-semibold">
                    <BadgeCheckIcon size={20} className="shrink-0" />
                    <span>
                      {diagnostic.score} / {diagnostic.maxScore} &bull; {diagnostic.readiness}
                    </span>
                  </span>
                )}
              </div>

              {diagnostic ? (
                <div className="mt-9 flex flex-col gap-3.5">
                  {diagnostic.domains.map((domain) => {
                    const label = domainLabel(domain.percent)
                    return (
                      <div key={domain.id}>
                        <div className="flex items-center justify-between gap-3 text-[13px] leading-5">
                          <span>{domain.label}</span>
                          <span className="flex shrink-0 items-center gap-3">
                            <span
                              className={`rounded-full px-2 text-[11px] leading-4 font-bold ${
                                label.strong
                                  ? 'bg-[#EDEBFA] text-primary'
                                  : 'bg-[#F6EADB] text-[#8A4B00]'
                              }`}
                            >
                              {label.text}
                            </span>
                            <span className="font-medium">{domain.percent}%</span>
                          </span>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EEF2F4]">
                          <div
                            className={`h-full rounded-full ${label.strong ? 'bg-primary' : 'bg-[#FFA048]'}`}
                            style={{ width: `${Math.min(100, Math.max(0, domain.percent))}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="mt-9 rounded-sm bg-[#EDF3F5] px-6 py-10 text-center">
                  <p className="text-[13px] leading-5 font-medium">
                    {hasDiagnostic
                      ? 'Rincian hasil tes diagnostik belum tersedia di profil.'
                      : 'Kamu belum mengerjakan tes diagnostik.'}
                  </p>
                  <p className="mt-1 text-xs leading-4 text-[#474554]">
                    {hasDiagnostic
                      ? 'Skor dan progres tiap domain akan tampil di sini setelah datanya tersedia.'
                      : 'Kerjakan tes untuk melihat progres tiap domain matematikamu.'}
                  </p>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                {hasDiagnostic ? (
                  <Link
                    to="/diagnostic"
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#E8EDF0] px-5 text-[13px] font-medium hover:bg-[#DDE5E8] sm:h-9 sm:w-auto"
                  >
                    <RefreshIcon size={18} /> Tes Ulang Diagnostik
                  </Link>
                ) : (
                  <Link
                    to="/diagnostic"
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-[13px] font-semibold text-white hover:bg-primary-dark sm:h-9 sm:w-auto"
                  >
                    Mulai Tes Diagnostik <ArrowRightIcon size={16} />
                  </Link>
                )}

                {hasDiagnostic && (
                  <button
                    type="button"
                    onClick={() => setModal('report')}
                    className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2B1FA8] px-5 text-[13px] font-semibold text-white hover:bg-[#241A8C] sm:h-9 sm:w-auto"
                  >
                    Lihat Rapor Lengkap <ArrowRightIcon size={16} />
                  </button>
                )}
              </div>
            </section>
          </div>
        </main>

        <footer className="border-t border-[#E3E8EA] py-4 text-center text-[13px] text-text-muted">
          <span className="inline-flex items-center gap-1.5">
            <LockIcon size={14} /> Data profil dan preferensi tersimpan di akun Mindora.
          </span>
        </footer>
      </div>

      {modal === 'edit' && (
        <EditProfileModal user={currentUser} extras={extras} onClose={closeModal} onSaved={handleSaved} onUpdate={updateProfile} />
      )}
      {modal === 'password' && (
        <ChangePasswordModal onClose={closeModal} onSaved={handleSaved} />
      )}
      {modal === 'goal' && (
        <DailyGoalModal extras={extras} onClose={closeModal} onSaved={handleSaved} onUpdatePreferences={updatePreferences} />
      )}
      {modal === 'reminder' && (
        <ReminderModal extras={extras} onClose={closeModal} onSaved={handleSaved} onUpdatePreferences={updatePreferences} />
      )}
      {modal === 'report' && <ReportModal summary={summary} onClose={closeModal} />}
    </div>
  )
}
