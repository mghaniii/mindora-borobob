import { useState } from 'react'
import { AuthButton } from './AuthButton.jsx'
import { GoogleIcon } from './icons'
import { useAuth } from '../useAuth'

export function GoogleAuthButton({ mode = 'login', disabled = false, onSuccess }) {
  const { loginWithGoogle, linkGoogleAccount } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const handleClick = async () => {
    setError('')
    setNotice('')
    setIsLoading(true)

    const result = mode === 'link'
      ? await linkGoogleAccount()
      : await loginWithGoogle()

    setIsLoading(false)

    if (!result.ok) {
      setError(result.error)
      return
    }

    if (mode === 'link' && result.message) {
      setNotice(result.message)
    }
    onSuccess?.(result)
  }

  return (
    <>
      <AuthButton
        variant="outline"
        onClick={handleClick}
        disabled={disabled || isLoading}
      >
        <GoogleIcon />
        {isLoading ? 'Menghubungkan Google...' : 'Lanjutkan dengan Google'}
      </AuthButton>

      {error && (
        <p
          role="alert"
          className="mt-3 rounded-xl bg-wrong px-4 py-3 text-sm font-medium text-[#93000A]"
        >
          {error}
        </p>
      )}

      {notice && (
        <output className="mt-3 block rounded-xl bg-[#E6F4EA] px-4 py-3 text-sm font-medium text-[#1E4620]">
          {notice}
        </output>
      )}
    </>
  )
}
