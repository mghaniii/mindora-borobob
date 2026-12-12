/**
 * Sumber data pengumuman/update yang tampil di halaman Login, Register,
 * dan pop-up setelah login/daftar. Ubah ACTIVE_ANNOUNCEMENT untuk mengganti
 * isi pengumuman, atau hubungkan ke endpoint API di masa depan tanpa
 * mengubah komponen/hook.
 */
const ACTIVE_ANNOUNCEMENT = {
  id: 'materi-pengantar-2026-12',
  badge: 'Bahan Bacaan Baru',
  title: 'Cara Berpikir & Simbol Matematika',
  message:
    'Sebelum masuk ke rumus dan hitungan, kenali dulu dua bahan pengantar: cara berpikir di balik matematika, mulai dari bahasa pola hingga kesalahan sebagai bagian dari proses belajar, lalu kebiasaan membaca simbol dengan kata. Lima belas sub-bab singkat menanti di paling atas katalog materi.',
  ctaLabel: 'Baca Sekarang',
  ctaHref: '/materi',
}

const POPUP_PENDING_KEY = 'mindora:pending-update-popup'
const POPUP_SEEN_KEY = 'mindora:update-popup-seen'

function readStorage(storage, key) {
  try {
    return storage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(storage, key, value) {
  try {
    storage.setItem(key, value)
  } catch {
    // Storage bisa tidak tersedia (mode privat); abaikan.
  }
}

function removeStorage(storage, key) {
  try {
    storage.removeItem(key)
  } catch {
    // Storage bisa tidak tersedia (mode privat); abaikan.
  }
}

export function getActiveAnnouncement() {
  return ACTIVE_ANNOUNCEMENT
}

/**
 * Dipanggil setelah login/daftar berhasil. Menandai bahwa pop-up perlu
 * ditampilkan di halaman protected pertama yang dibuka pengguna.
 */
export function requestAnnouncementPopup() {
  const announcement = getActiveAnnouncement()
  if (!announcement) return
  const seenId = readStorage(window.localStorage, POPUP_SEEN_KEY)
  if (seenId === announcement.id) return
  writeStorage(window.sessionStorage, POPUP_PENDING_KEY, announcement.id)
}

/**
 * Mengecek apakah pop-up harus tampil: ada permintaan setelah auth dan
 * pengumuman ini belum pernah ditutup pengguna.
 */
export function shouldShowAnnouncementPopup() {
  const announcement = getActiveAnnouncement()
  if (!announcement) return false
  const pendingId = readStorage(window.sessionStorage, POPUP_PENDING_KEY)
  const seenId = readStorage(window.localStorage, POPUP_SEEN_KEY)
  return pendingId === announcement.id && seenId !== announcement.id
}

/**
 * Menandai pop-up sudah dilihat sehingga tidak muncul lagi untuk id
 * pengumuman yang sama, lalu menghapus permintaan yang tertunda.
 */
export function markAnnouncementPopupSeen() {
  const announcement = getActiveAnnouncement()
  if (!announcement) return
  writeStorage(window.localStorage, POPUP_SEEN_KEY, announcement.id)
  removeStorage(window.sessionStorage, POPUP_PENDING_KEY)
}
