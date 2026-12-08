import { FireIcon, TimerIcon, CheckIcon, HourglassIcon } from './StreakIcons'

export function StreakTodaySession({ overview }) {
  const { streakDays, dailyTarget, remainingMinutes } = overview
  const spent = dailyTarget?.spentMinutes ?? 0
  const total = dailyTarget?.totalMinutes ?? 0
  const progressPct = total > 0 ? Math.round((spent / total) * 100) : 0

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6 flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-light px-3 py-1 text-xs font-semibold text-primary-dark">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          Sesi Hari Ini
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-warning">
          <HourglassIcon className="w-3.5 h-3.5" />
          Target Hari Ini Hampir Tuntas
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-secondary/15 flex items-center justify-center text-secondary shrink-0">
            <FireIcon className="w-7 h-7" />
          </div>
          <div className="flex flex-col">
            <span className="text-text-main text-3xl font-extrabold leading-none">
              {streakDays} Hari
            </span>
            <span className="text-text-muted text-sm font-medium mt-1">
              Berturut-turut tanpa jeda
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <TimerIcon className="w-5 h-5" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-text-main text-base font-bold">
              {spent}<span className="text-text-subtle font-normal text-sm"> / {total}</span> Menit
            </span>
            <span className="text-text-subtle text-xs font-medium">Target Harian</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-muted font-medium">Progres Akumulasi Waktu</span>
          <span className="text-primary font-bold">{progressPct}% Selesai</span>
        </div>
        <div className="h-2.5 w-full bg-surface-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm text-text-muted">
        <span className="w-5 h-5 rounded-full bg-correct/15 text-correct-dark flex items-center justify-center shrink-0">
          <CheckIcon className="w-3 h-3" />
        </span>
        <span>
          Tinggal <strong className="text-text-main">{remainingMinutes} menit</strong> lagi untuk
          mengunci target harian penuh!
        </span>
      </div>
    </div>
  )
}

export default StreakTodaySession
