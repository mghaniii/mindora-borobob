import { Routes, Route, useParams, Navigate } from 'react-router-dom'
import { PostAuthAnnouncement, useAuth } from '../features/auth'

import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Dashboard from '../pages/Dashboard'
import Diagnostic from '../pages/Diagnostic'
import DiagnosticHistory from '../pages/DiagnosticHistory'
import Materi from '../pages/Materi'
import MateriDetail from '../pages/MateriDetail'
import Latihan from '../pages/Latihan'
import LatihanKuis from '../pages/LatihanKuis'
import ForgotPassword from '../pages/ForgotPassword'
import ResetPassword from '../pages/ResetPassword'
import CreatePassword from '../pages/CreatePassword'
import Profile from '../pages/Profile'
import Streak from '../pages/Streak'

function FallbackRedirect() {
  const { user, isLoggedIn, isAuthLoading } = useAuth()

  if (isAuthLoading) {
    return (
      <output className="flex min-h-screen items-center justify-center bg-surface-bg text-text-muted">
        Memeriksa sesi...
      </output>
    )
  }

  if (isLoggedIn) {
    return (
      <Navigate
        to={user?.hasCompletedDiagnostic ? '/dashboard' : '/diagnostic'}
        replace
      />
    )
  }

  return <Navigate to="/login" replace />
}

function ProtectedRoute({ children }) {
  const { isLoggedIn, isAuthLoading } = useAuth()

  if (isAuthLoading) {
    return (
      <output className="flex min-h-screen items-center justify-center bg-surface-bg text-text-muted">
        Memeriksa sesi...
      </output>
    )
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />
  }

  return (
    <>
      {children}
      <PostAuthAnnouncement />
    </>
  )
}

// Remount saat itemId berganti agar state kuis selalu segar
function LatihanKuisRoute() {
  const { itemId } = useParams()
  return <LatihanKuis key={itemId} />
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route
        path="/create-password"
        element={
          <ProtectedRoute>
            <CreatePassword />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/streak"
        element={
          <ProtectedRoute>
            <Streak />
          </ProtectedRoute>
        }
      />
      <Route
        path="/materi"
        element={
          <ProtectedRoute>
            <Materi />
          </ProtectedRoute>
        }
      />
      <Route
        path="/materi/:materialId"
        element={
          <ProtectedRoute>
            <MateriDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/latihan"
        element={
          <ProtectedRoute>
            <Latihan />
          </ProtectedRoute>
        }
      />
      <Route
        path="/latihan/:itemId"
        element={
          <ProtectedRoute>
            <LatihanKuisRoute />
          </ProtectedRoute>
        }
      />
      <Route
        path="/diagnostic"
        element={
          <ProtectedRoute>
            <Diagnostic />
          </ProtectedRoute>
        }
      />
      <Route
        path="/riwayat-diagnostik"
        element={
          <ProtectedRoute>
            <DiagnosticHistory />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<FallbackRedirect />} />
    </Routes>
  )
}