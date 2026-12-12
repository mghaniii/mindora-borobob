import { useState } from 'react'
import MathText from '../../../components/MathText.jsx'
import { CheckIcon, LockIcon, PlayIcon } from './ModuleIcons.jsx'

const DEFAULT_MODULE_LABELS = { formula: 'Rumus Kunci', problem: 'Contoh Soal', solution: 'Pembahasan' }

const MODULE_LABELS = {
  pengantar: { formula: 'Inti Gagasan', problem: 'Pertanyaan Refleksi', solution: 'Poin Refleksi' },
}

function ModuleStatus({ module: item, isLocked }) {
  if (item.completed) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-correct/15 px-2.5 py-1 text-[11px] font-bold text-correct-dark">
        <CheckIcon className="w-3 h-3" />
        Selesai
      </span>
    )
  }
  if (isLocked) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-surface-card px-2.5 py-1 text-[11px] font-bold text-text-subtle">
        <LockIcon className="w-3 h-3" />
        Terkunci
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary-dark">
      <PlayIcon className="w-3 h-3" />
      {item.index - 1 <= 0 ? 'Belum dimulai' : 'Siap dipelajari'}
    </span>
  )
}

function ModuleLesson({ module: item, isLocked, isUpdating, onComplete, onClose, labels }) {
  return (
    <div className="mt-4 rounded-2xl border border-primary/30 bg-surface-bg p-5 flex flex-col gap-5 animate-fade-up">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          Sub-bab {item.index}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pelajaran"
          className="text-text-subtle hover:text-text-main text-sm font-semibold cursor-pointer"
        >
          Tutup
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <h4 className="text-base font-bold text-text-main">{item.title}</h4>
        <MathText className="text-sm text-text-muted leading-relaxed whitespace-pre-line">{item.summary}</MathText>
      </div>

      {item.keyFormula && (
        <div className="rounded-xl bg-white border border-slate-200/80 p-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-text-subtle">
            {labels.formula}
          </span>
          <MathText className="mt-1 text-sm font-bold text-primary-dark break-words">{item.keyFormula}</MathText>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl bg-white border border-slate-200/80 p-4 flex flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-text-subtle">
            {labels.problem}
          </span>
          <MathText className="text-sm text-text-main leading-relaxed">{item.exampleProblem}</MathText>
        </div>
        <div className="rounded-xl bg-white border border-correct/30 p-4 flex flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-correct-dark">
            {labels.solution}
          </span>
          <MathText className="text-sm text-text-main leading-relaxed whitespace-pre-line">{item.exampleSolution}</MathText>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 flex-wrap">
        <span className="text-xs text-text-subtle">Estimasi {item.durationMinutes} menit</span>
        {!item.completed && !isLocked && (
          <button
            type="button"
            onClick={onComplete}
            disabled={isUpdating}
            className="px-5 py-2.5 rounded-full bg-primary text-white text-xs sm:text-sm font-bold hover:bg-primary-dark transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-wait"
          >
            {isUpdating ? 'Menyimpan…' : 'Tandai Selesai'}
          </button>
        )}
      </div>
    </div>
  )
}

export function MaterialModuleList({ modules, completedSubtopics, isLocked, isUpdating, onCompleteModule, categoryFilter }) {
  const [openIndex, setOpenIndex] = useState(null)
  const labels = MODULE_LABELS[categoryFilter] || DEFAULT_MODULE_LABELS

  if (!modules || modules.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 text-sm text-text-muted">
        Belum ada sub-bab pada materi ini.
      </div>
    )
  }

  const unlockedUntil = isLocked ? 0 : completedSubtopics + 1

  return (
    <div className="flex flex-col gap-3">
      {modules.map((item) => {
        const moduleLocked = isLocked || item.index > unlockedUntil
        const isOpen = openIndex === item.index
        const active = item.index === completedSubtopics + 1 && !isLocked
        return (
          <article
            key={item.index}
            className={`bg-white shadow-card rounded-2xl border p-5 flex flex-col ${
              isOpen ? 'border-primary/40' : active ? 'border-primary/40' : 'border-slate-200/80'
            }`}
          >
            <div className="flex items-center gap-4">
              <span
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold ${
                  item.completed
                    ? 'bg-correct-light text-correct-dark'
                    : active
                      ? 'bg-primary/10 text-primary'
                      : 'bg-surface-card text-text-subtle'
                }`}
              >
                {item.completed ? <CheckIcon className="w-4 h-4" /> : item.index}
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-text-main">{item.title}</h3>
                <MathText as="p" className="text-xs text-text-muted mt-1 line-clamp-1">{item.summary}</MathText>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <ModuleStatus module={item} isLocked={moduleLocked} />
                {!moduleLocked && (
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : item.index)}
                    className="text-xs font-bold text-primary hover:text-primary-dark cursor-pointer"
                  >
                    {isOpen ? 'Sembunyikan' : item.completed ? 'Ulas' : 'Mulai Belajar'}
                  </button>
                )}
              </div>
            </div>
            {isOpen && !moduleLocked && (
              <ModuleLesson
                module={item}
                isLocked={moduleLocked}
                isUpdating={isUpdating}
                labels={labels}
                onComplete={() => onCompleteModule(item.index)}
                onClose={() => setOpenIndex(null)}
              />
            )}
          </article>
        )
      })}
    </div>
  )
}

export default MaterialModuleList
