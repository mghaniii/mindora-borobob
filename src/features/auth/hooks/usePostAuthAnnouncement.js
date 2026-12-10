import { useCallback, useState } from 'react'
import {
  getActiveAnnouncement,
  markAnnouncementPopupSeen,
  shouldShowAnnouncementPopup,
} from '../services/announcementService'

/**
 * Mengelola pop-up pengumuman yang muncul sekali setelah login/daftar.
 * Status "sudah dilihat" disimpan per id di localStorage oleh service.
 */
export function usePostAuthAnnouncement() {
  const [announcement] = useState(() => getActiveAnnouncement())
  const [isOpen, setIsOpen] = useState(shouldShowAnnouncementPopup)

  const close = useCallback(() => {
    setIsOpen(false)
    markAnnouncementPopupSeen()
  }, [])

  return { announcement, isOpen, close }
}

export default usePostAuthAnnouncement
