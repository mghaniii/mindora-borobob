import { useCallback, useState } from 'react'
import { getActiveAnnouncement } from '../services/announcementService'

const STORAGE_KEY = 'mindora:auth-announcement-dismissed'

function readDismissedId() {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

/**
 * Mengelola pengumuman update di halaman auth.
 * Status "tutup" disimpan per id, sehingga pengumuman baru tetap muncul lagi.
 */
export function useAnnouncement() {
  const [announcement] = useState(() => getActiveAnnouncement())
  const [dismissedId, setDismissedId] = useState(readDismissedId)

  const dismiss = useCallback(() => {
    if (!announcement) return
    setDismissedId(announcement.id)
    try {
      window.localStorage.setItem(STORAGE_KEY, announcement.id)
    } catch {
      // localStorage bisa tidak tersedia (mode privat); abaikan.
    }
  }, [announcement])

  return {
    announcement,
    isDismissed: Boolean(announcement) && dismissedId === announcement.id,
    dismiss,
  }
}
