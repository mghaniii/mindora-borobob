
import { Link, Navigate } from 'react-router-dom'
import { AuthAnnouncement, AuthLayout, RegisterForm, useAuth } from '../features/auth'

export default function Register() {
  const { user, isLoggedIn, isAuthLoading } = useAuth()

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

  return (
    <AuthLayout
      footer={
        <>
          Sudah punya akun?{' '}
          <Link
            to="/login"
            className="font-semibold text-primary underline underline-offset-2 hover:text-primary-dark"
          >
            Masuk di sini
          </Link>
        </>
      }
    >
      <AuthAnnouncement />
      <RegisterForm />
    </AuthLayout>
  )
}
