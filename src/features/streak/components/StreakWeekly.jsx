import { FireIcon, SnowflakeIcon, TrophyIcon } from './StreakIcons'

function DayMarker({ status }) {
  if (status === 'freeze') {
    return (
      <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center">
        <SnowflakeIcon className="w-6 h-6" />
      </div>
    )
  }
  if (status === 'today') {
    return (
      <div className="relative">
        <div className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center">
          <TrophyIcon className="w-6 h-6" />
        </div>
        <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-secondary ring-2 ring-white" />
      </div>
    )
  }
  return (
    <div className="w-11 h-11 rounded-full bg-correct/15 text-correct-dark flex items-center justify-center">
      <FireIcon className="w-6 h-6" />
    </div>
  )
}

export function StreakWeekly({ weekly, freezeCount }) {
  const days = weekly?.days ?? []

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6 flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-text-main text-lg font-bold">Runtutan Mingguan</h2>
        <span className="rounded-md bg-surface-card px-2.5 py-1 text-xs font-semibold text-text-muted">
          {weekly?.weekLabel}
        </span>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => (
          <div key={day.date} className="flex flex-col items-center gap-1.5">
            <span
              className={`text-[11px] font-semibold ${
                day.status === 'today' ? 'text-primary' : 'text-text-subtle'
              }`}
            >
              {day.dayLabel}
            </span>
            <DayMarker status={day.status} />
            <span
              className={`text-xs font-semibold ${
                day.status === 'today' ? 'text-primary' : 'text-text-muted'
              }`}
            >
              {day.date}
            </span>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-surface-card p-4 flex gap-3">
        <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
          <SnowflakeIcon className="w-5 h-5" />
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="text-text-main text-sm font-bold">
              {freezeCount} Streak Freeze Aktif
            </span>
            <span className="rounded bg-surface-muted/60 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-text-subtle">
              PROTEKSI
            </span>
          </div>
          <p className="text-text-subtle text-xs leading-relaxed">
            Aman jika kamu terlewati 1 hari tanpa memutus runutan belajarmu.
          </p>
        </div>
      </div>
    </div>
  )
}

export default StreakWeekly
