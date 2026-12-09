import { useAnnouncement } from '../hooks/useAnnouncement'

/**
 * Banner pengumuman update yang muncul di halaman Login & Register.
 * Bisa ditutup pengguna; status tutup disimpan lewat useAnnouncement.
 */
export function AuthAnnouncement({ className = '' }) {
  const { announcement, isDismissed, dismiss } = useAnnouncement()

  if (!announcement || isDismissed) return null

  return (
    <output
      aria-live="polite"
      className={`animate-fade-up mb-5 block rounded-2xl bg-primary-light p-4 sm:mb-6 ${className}`}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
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
          <h2 className="mt-1 text-sm leading-5 font-bold text-text-main">
            {announcement.title}
          </h2>
          <p className="mt-1 text-sm leading-5 text-text-muted">
            {announcement.message}
          </p>
        </div>

        <button
          type="button"
          onClick={dismiss}
          aria-label="Tutup pengumuman"
          className="-mt-1 -mr-1 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-primary/10 hover:text-primary-dark focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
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
    </output>
  )
}

export default AuthAnnouncement
