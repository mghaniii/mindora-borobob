import React from 'react'
import iconFire from '../../../assets/icon-fire-dashboard.svg'
import iconCheck from '../../../assets/icon-check-dashboard.svg'

export function DashboardStats({ streakDays, totalXp, completedModules, onStreakClick }) {
  // Daftar data metrik ringkasan (Streak, XP, dan Modul Selesai)
  const stats = [
    {
      id: 'streak',
      title: 'Streak Belajar',
      value: `${streakDays} Hari`,
      subValue: 'Berturut',
      iconBg: 'bg-secondary/15',
      icon: (
        <img src={iconFire} alt="" className="w-5 h-5 object-contain" />
      ),
    },
    {
      id: 'xp',
      title: 'Total Poin',
      value: `${totalXp} XP`,
      subValue: null,
      iconBg: 'bg-primary/10',
      icon: (
        <svg className="w-6 h-6 fill-current text-primary" viewBox="0 0 24 24">
          <path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
        </svg>
      ),
    },
    {
      id: 'modules',
      title: 'Modul Selesai',
      value: `${completedModules} Modul`,
      subValue: null,
      iconBg: 'bg-surface-card',
      icon: (
        <img src={iconCheck} alt="" className="w-5 h-5 object-contain" />
      ),
    },
  ]

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((item) => {
        const clickable = item.id === 'streak' && typeof onStreakClick === 'function'
        const cardClass = `p-5 bg-white rounded-2xl border border-slate-100/80 shadow-card flex items-center gap-4 transition-all ${clickable ? 'cursor-pointer hover:border-primary/40 hover:shadow-[0px_0px_12px_0px_rgba(108,92,231,0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 text-left' : ''}`
        const content = (
          <>
            <div className={`w-12 h-12 ${item.iconBg} rounded-[48px] flex items-center justify-center shrink-0`}>
              {item.icon}
            </div>
            <div className="flex flex-col">
              <span className="text-gray-500 text-xs font-medium font-sans">
                {item.title}
              </span>
              <span className="text-zinc-900 text-lg font-bold font-sans">
                {item.value} {item.subValue && <span className="text-xs font-normal text-gray-500 block sm:inline">{item.subValue}</span>}
              </span>
            </div>
          </>
        )
        if (clickable) {
          return (
            <button type="button" key={item.id} onClick={onStreakClick} className={cardClass}>
              {content}
            </button>
          )
        }
        return <div key={item.id} className={cardClass}>{content}</div>
      })}
    </div>
  )
}

export default DashboardStats
