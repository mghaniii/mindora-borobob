import { usePostAuthAnnouncement } from '../hooks/usePostAuthAnnouncement'
import { AuthAnnouncementModal } from './AuthAnnouncementModal'

/**
 * Penghubung pop-up pengumuman dengan halaman protected. Ditempatkan di
 * ProtectedRoute agar muncul di halaman pertama setelah login/daftar.
 */
export function PostAuthAnnouncement() {
  const { announcement, isOpen, close } = usePostAuthAnnouncement()

  if (!isOpen || !announcement) return null

  return <AuthAnnouncementModal announcement={announcement} onClose={close} />
}

export default PostAuthAnnouncement
