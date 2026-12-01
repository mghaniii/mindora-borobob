import React from 'react'

/**
 * Komponen PerformaMatriksCard
 * Widget statistik performa materi matriks di bagian bawah halaman
 */
export function PerformaMatriksCard({ performance }) {
  if (!performance) return null

  return (
    <div className="w-full bg-white p-5 sm:p-6 border border-slate-200/70 shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 text-left">
      {/* Sisi Kiri: Ikon & Label Performa */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8  text-primary flex items-center justify-center">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
        </div>
        <h3 className="text-text-main text-base font-bold font-sans tracking-tight">
          {performance.title}
        </h3>
      </div>

      {/* Sisi Kanan: 3 Indikator Statistik */}
      <div className="flex items-center gap-6 sm:gap-10 flex-wrap">
        {/* Indikator 1: Rata-Rata Akurasi */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-violet-100 text-primary flex items-center justify-center shrink-0">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-medium text-slate-500 font-sans leading-tight">
              {performance.accuracy.label}
            </span>
            <div className="flex items-baseline gap-1 font-sans">
              <span className="text-sm sm:text-base font-bold text-text-main">
                {performance.accuracy.value}
              </span>
            </div>
            <span className="text-[11px] font-normal text-text-subtle font-sans">
              {performance.accuracy.detail}
            </span>
          </div>
        </div>

        {/* Indikator 2: Kecepatan Rata-Rata */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 14 10" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-medium text-slate-500 font-sans leading-tight">
              {performance.speed.label}
            </span>
            <div className="flex items-baseline gap-1 font-sans">
              <span className="text-sm sm:text-base font-bold text-text-main">
                {performance.speed.value}
              </span>
              {performance.speed.unit && (
                <span className="text-xs font-normal text-text-subtle">
                  {performance.speed.unit}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Indikator 3: Kesiapan Bab */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-violet-100 text-primary flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-medium text-slate-500 font-sans leading-tight">
              {performance.readiness.label}
            </span>
            <div className="flex items-center gap-1.5 font-sans">
              <span className="text-sm sm:text-base font-bold text-primary">
                {performance.readiness.value}
              </span>
            </div>
            <span className="text-[11px] font-normal text-text-subtle font-sans">
              {performance.readiness.detail}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PerformaMatriksCard

