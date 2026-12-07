import { useEffect, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { AuthLayout, ResetPasswordForm, useAuth } from '../features/auth'

function extractHashToken() {
  const hash = window.location.hash.replace(/^#/, '')
  if (!hash) return ''
  return new URLSearchParams(hash).get('token') || ''
}

export default function ResetPassword() {
  const { user, isLoggedIn, isAuthLoading } = useAuth()
  const [searchParams] = useSearchParams()
  const [hashToken] = useState(() => extractHashToken())
  const token = hashToken || searchParams.get('token') || ''

  useEffect(() => {
    if (hashToken && window.location.hash) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`,
      )
    }
  }, [hashToken])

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
