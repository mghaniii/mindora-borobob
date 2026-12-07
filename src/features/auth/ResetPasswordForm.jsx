
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthButton } from './components/AuthButton.jsx'
import { GoogleAuthButton } from './components/GoogleAuthButton'
import { PasswordField } from './components/PasswordField'
import { validateResetPassword } from './validators'
import { completePasswordReset } from './authService'

export function ResetPasswordForm({ token }) {
  const navigate = useNavigate()
  const [values, setValues] = useState({ password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [success, setSuccess] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [redirectTo, setRedirectTo] = useState('')

  useEffect(() => {
    if (!redirectTo) return
    const timer = setTimeout(() => navigate(redirectTo, { replace: true }), 1500)
    return () => clearTimeout(timer)
  }, [redirectTo, navigate])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setSubmitError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = validateResetPassword(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    const result = await completePasswordReset({ token, password: values.password })
    setIsSubmitting(false)

    if (result.ok) {
      setSuccess('Password berhasil diubah. Mengalihkan ke halaman Login...')
      setRedirectTo('/login')
      return
    }

    setSubmitError(result.error)
    if (result.expired) setRedirectTo('/forgot-password')
  }

  return (
    <>
      <h1 className="text-2xl font-extrabold sm:text-[30px] sm:leading-9 lg:text-[32px] lg:leading-10">Buat password baru</h1>
      <p className="mt-2 text-sm leading-6 sm:mt-3 sm:text-base">Jangan di lupain lagi ya!</p>

      <form onSubmit={handleSubmit} noValidate className="mt-5 sm:mt-7">
        <PasswordField
          id="password"
          name="password"
          label="Password Baru"
          placeholder="Buat password minimal 8 karakter"
          autoComplete="new-password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />

        <PasswordField
          id="confirmPassword"
          name="confirmPassword"
          label="Konfirmasi Password"
          placeholder="Ulangi password anda"
          autoComplete="new-password"
          className="mt-3.5 sm:mt-4"
          value={values.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        {submitError && (
          <p role="alert" className="mt-4 rounded-xl bg-wrong px-4 py-3 text-sm font-medium text-[#93000A]">
            {submitError}
          </p>
        )}

        {success && (
          <p role="status" className="mt-4 rounded-xl bg-[#E6F4EA] px-4 py-3 text-sm font-medium text-[#1E4620]">
            {success}
          </p>
        )}

        <AuthButton
          type="submit"
          disabled={isSubmitting || Boolean(success)}
          className="mt-6 sm:mt-7"
        >
          {isSubmitting ? 'Memproses...' : 'Simpan Password'}
        </AuthButton>
      </form>

      <div className="my-4 flex items-center gap-4 text-sm leading-5 sm:my-5">
        <span className="flex-1 border-t-[0.5px] border-[#95999A]" />
        <span>atau</span>
        <span className="flex-1 border-t-[0.5px] border-[#95999A]" />
      </div>

      <GoogleAuthButton disabled={isSubmitting || Boolean(success)} />
    </>
  )
}
