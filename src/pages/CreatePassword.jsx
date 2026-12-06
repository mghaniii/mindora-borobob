import { Link } from 'react-router-dom'
import { AuthLayout, CreatePasswordForm } from '../features/auth'

export default function CreatePassword() {
  return (
    <AuthLayout
      footer={
        <>
          Sudah selesai?{' '}
          <Link
            to="/profile"
            className="font-semibold text-primary underline underline-offset-2 hover:text-primary-dark"
          >
            Kembali ke Profil
          </Link>
        </>
      }
    >
      <CreatePasswordForm />
    </AuthLayout>
  )
}
