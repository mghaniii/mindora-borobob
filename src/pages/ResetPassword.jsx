import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { AuthLayout, ResetPasswordForm, useAuth } from '../features/auth'

export default function ResetPassword() {
  const { user, isLoggedIn, isAuthLoading } = useAuth()
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')

  if (isAuthLoading) {
    return <output className="flex min-h-screen items-center justify-center">Memeriksa sesi...</output>
  }

  if (isLoggedIn) {
    return (
      <Navigate
        to={user?.hasCompletedDiagnostic ? '/dashboard' : '/diagnostic'}
        replace
      />
    )
  }

  if (!token) {
    return <Navigate to="/forgot-password" replace />
  }

  return (
    <AuthLayout
      footer={
        <>
          Belum punya akun?{' '}
          <Link
            to="/register"
            className="font-semibold text-primary underline underline-offset-2 hover:text-primary-dark"
          >
            Buat di sini
          </Link>
        </>
      }
    >
      <ResetPasswordForm token={token} />
    </AuthLayout>
  )
}
