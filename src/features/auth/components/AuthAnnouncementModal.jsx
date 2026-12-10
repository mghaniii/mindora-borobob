import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * Pop-up pengumuman update yang tampil sekali di halaman protected
 * setelah pengguna berhasil login atau daftar.
 */
export function AuthAnnouncementModal({ announcement, onClose }) {
  const navigate = useNavigate()
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  if (!announcement) return null

  const handleCta = () => {
    const href = announcement.ctaHref
    onClose()
    if (href) navigate(href)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Tutup pengumuman"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-shadow/50"
      />

      <dialog
        open
        aria-labelledby="post-auth-announcement-title"
        className="animate-fade-up relative z-10 m-0 max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-3xl border-0 bg-white p-6 text-text-main shadow-xl sm:p-7"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />
            </svg>
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold tracking-wide text-primary-dark uppercase">
              {announcement.badge}
            </p>
            <h2
              id="post-auth-announcement-title"
              className="mt-1 text-lg leading-6 font-bold text-text-main"
            >
              {announcement.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup pengumuman"
            className="-mt-1 -mr-1 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-surface-bg hover:text-text-main focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <p className="mt-4 text-sm leading-6 text-text-muted">
          {announcement.message}
        </p>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-surface-bg px-4 text-sm font-semibold text-text-main transition-colors hover:bg-surface-muted focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
          >
            Nanti saja
          </button>
          {announcement.ctaHref && (
            <button
              type="button"
              onClick={handleCta}
              className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
            >
              {announcement.ctaLabel || 'Lihat'}
            </button>
          )}
        </div>
      </dialog>
    </div>
  )
}

export default AuthAnnouncementModal
