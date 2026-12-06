const GIS_SCRIPT_SRC = 'https://accounts.google.com/gsi/client'

let gisScriptPromise = null

function loadGoogleIdentityScript() {
  if (window.google?.accounts?.oauth2) {
    return Promise.resolve(window.google)
  }

  if (gisScriptPromise) {
    return gisScriptPromise
  }

  gisScriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${GIS_SCRIPT_SRC}"]`)
    if (existing) {
      existing.addEventListener('load', () => resolve(window.google), { once: true })
      existing.addEventListener(
        'error',
        () => {
          gisScriptPromise = null
          reject(new Error('Gagal memuat layanan Google Sign-In.'))
        },
        { once: true },
      )
      return
    }

    const script = document.createElement('script')
    script.src = GIS_SCRIPT_SRC
    script.async = true
    script.defer = true
    script.onload = () => {
      if (window.google?.accounts?.oauth2) {
        resolve(window.google)
      } else {
        gisScriptPromise = null
        reject(new Error('Layanan Google Sign-In tidak tersedia.'))
      }
    }
    script.onerror = () => {
      gisScriptPromise = null
      reject(new Error('Gagal memuat layanan Google Sign-In. Periksa koneksi internet Anda.'))
    }
    document.head.appendChild(script)
  })

  return gisScriptPromise
}

/**
 * Membuka popup Google Identity Services (OAuth 2.0 Authorization Code flow)
 * dan mengembalikan authorization code untuk diverifikasi oleh backend.
 */
export async function requestGoogleAuthCode() {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
  if (!clientId) {
    throw new Error('Login Google belum dikonfigurasi (VITE_GOOGLE_CLIENT_ID belum diisi).')
  }

  const google = await loadGoogleIdentityScript()

  return new Promise((resolve, reject) => {
    let settled = false

    const client = google.accounts.oauth2.initCodeClient({
      client_id: clientId,
      scope: 'openid email profile',
      ux_mode: 'popup',
      callback: (response) => {
        if (settled) return
        settled = true

        if (response?.error) {
          reject(new Error('Autentikasi Google dibatalkan atau gagal.'))
          return
        }

        if (!response?.code) {
          reject(new Error('Google tidak mengembalikan kode otorisasi.'))
          return
        }

        resolve(response.code)
      },
      error_callback: (err) => {
        if (settled) return
        settled = true

        if (err?.type === 'popup_failed_to_open') {
          reject(new Error('Popup Google diblokir oleh browser. Izinkan popup lalu coba lagi.'))
          return
        }

        if (err?.type === 'popup_closed') {
          reject(new Error('Login Google dibatalkan.'))
          return
        }

        reject(new Error('Gagal membuka jendela login Google.'))
      },
    })

    client.requestCode()
  })
}
