import { RocketIcon, TrophyIcon } from './StreakIcons'

export function StreakBanner({ banner, onViewBadges }) {
  if (!banner) return null

  return (
    <div className="rounded-2xl border border-slate-100 shadow-card bg-gradient-to-r from-surface-status to-secondary/10 p-5 flex items-center justify-between gap-4 flex-wrap">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-white text-secondary flex items-center justify-center shrink-0 shadow-xs">
          <RocketIcon className="w-6 h-6" />
        </div>
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-text-main text-base font-bold">
              🎉 {banner.headline}
            </span>
            <span className="rounded-full bg-primary/10 text-primary-dark text-xs font-bold px-2.5 py-0.5">
              +{banner.xp} XP
            </span>
          </div>
          <p className="text-text-muted text-sm">{banner.subtext}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onViewBadges}
        className="inline-flex items-center gap-2 rounded-full bg-white text-text-main text-sm font-bold px-4 py-2.5 border border-slate-200/80 hover:border-primary hover:text-primary-dark transition-all active:scale-[0.98] cursor-pointer"
      >
        <TrophyIcon className="w-4 h-4 text-secondary" />
        Lihat Badge
      </button>
    </div>
  )
}

export default StreakBanner
