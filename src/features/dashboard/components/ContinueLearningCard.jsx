import React from 'react'
import Button from '../../../components/common/Button.jsx'
import iconLanjutkan from '../../../assets/Icon-lanjutkan-dashboard.svg'
import iconLanjutkanDashboard2 from '../../../assets/icon-lanjutkan-dashboard2.svg'

export function ContinueLearningCard({
  chapter,
  title,
  completedSubtopics,
  totalSubtopics,
  progressPercentage,
  onContinue,
}) {
  return (
    <div className="w-full p-6 bg-white rounded-2xl border border-slate-100/80 shadow-card flex flex-col gap-4">
      {/* Judul kartu & label bab */}
      <div className="flex items-center justify-between">
        <h2 className="text-zinc-900 text-lg font-bold font-sans">
          Lanjutkan Pembelajaran
        </h2>
        <span className="text-primary text-xs font-semibold tracking-wide  px-3 py-1 rounded-full">
          {chapter}
        </span>
      </div>

      {/* Kotak detail materi pembelajaran */}
      <div className="p-4 bg-surface-card hover:bg-slate-100/70 transition-colors rounded-[48px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12  text-primary rounded-xl flex items-center justify-center shrink-0">
            <img
              src={iconLanjutkanDashboard2}
              alt=""
              className="w-12 h-12 object-contain shrink-0"
            />
          </div>
          <div>
            <h3 className="text-zinc-900 text-base font-bold font-sans">
              {title}
            </h3>
            <p className="text-gray-500 text-xs font-normal">
              {completedSubtopics} dari {totalSubtopics} Sub-bab selesai ({progressPercentage}%)
            </p>
          </div>
        </div>

        <Button
          variant="primary"
          size="md"
          withArrow={false}
          iconRight={
            <img
              src={iconLanjutkan}
              alt=""
              className="w-2.5 h-3 object-contain shrink-0 ml-0.5"
            />
          }
          onClick={onContinue}
          className="self-end sm:self-center"
        >
          Lanjutkan
        </Button>
      </div>

      {/* Garis indikator progres linear */}
      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
    </div>
  )
}

export default ContinueLearningCard
