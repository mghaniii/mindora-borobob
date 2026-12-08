import { MedalIcon, TrophyIcon, BrainIcon, CrownIcon, CheckIcon, LockIcon, FireIcon } from './StreakIcons'

const ICONS = {
  medal: MedalIcon,
  trophy: TrophyIcon,
  brain: BrainIcon,
  crown: CrownIcon,
}

function AchievementCard({ item }) {
  const Icon = ICONS[item.icon] || TrophyIcon
  const isActive = item.status === 'active'

  return (
    <div
      className={`rounded-2xl border p-5 flex flex-col gap-4 transition-all ${
        isActive
          ? 'border-secondary/40 bg-gradient-to-b from-white to-secondary/10 shadow-card'
          : 'border-slate-100 bg-white shadow-card'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
            item.status === 'locked' ? 'bg-surface-card text-text-subtle' : 'bg-secondary/15 text-secondary'
          }`}
        >
          <Icon className="w-6 h-6" />
        </div>
        {item.status === 'locked' ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-surface-card px-2.5 py-1 text-[11px] font-semibold text-text-subtle">
            <LockIcon className="w-3 h-3" />
            {item.currentDays}/{item.targetDays} Hari
          </span>
        ) : (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
              isActive ? 'bg-secondary/15 text-warning' : 'bg-correct/15 text-correct-dark'
            }`}
          >
            {isActive && <FireIcon className="w-3 h-3" />}
            Terbuka
            <CheckIcon className="w-3 h-3" />
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-text-main text-base font-bold">{item.title}</h3>
        <p className="text-text-subtle text-xs leading-relaxed">{item.description}</p>
      </div>

      <div className="mt-auto pt-1">
        {item.status === 'locked' ? (
          <div className="flex flex-col gap-2">
            <div className="h-1.5 w-full bg-surface-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: `${item.progressPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-semibold">
              <span className="text-text-subtle">Progres: {item.progressPct}%</span>
              <span className="text-primary">{item.remainingLabel}</span>
            </div>
          </div>
        ) : (
          <span
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold ${
              isActive ? 'bg-secondary/15 text-warning' : 'text-correct-dark'
            }`}
          >
            {isActive ? <FireIcon className="w-3.5 h-3.5" /> : <CheckIcon className="w-3.5 h-3.5" />}
            {item.achievedLabel}
          </span>
        )}
      </div>
    </div>
  )
}

export function StreakAchievements({ items }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((item) => (
        <AchievementCard key={item.id} item={item} />
      ))}
    </div>
  )
}

export default StreakAchievements
