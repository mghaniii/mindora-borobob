/**
 * Sumber data pengumuman/update yang tampil di halaman Login & Register.
 * Ubah ACTIVE_ANNOUNCEMENT untuk mengganti isi banner, atau hubungkan ke
 * endpoint API di masa depan tanpa mengubah komponen/hook.
 */
const ACTIVE_ANNOUNCEMENT = {
  id: 'materi-bilangan-2026-01',
  badge: 'Materi Terbaru',
  title: 'Materi Bilangan sudah diperbarui!',
  message:
    'Kini lebih menarik dibaca: kenali apa itu bilangan, jenis-jenisnya, dan contohnya di kehidupan sehari-hari.',
}

export function getActiveAnnouncement() {
  return ACTIVE_ANNOUNCEMENT
}
