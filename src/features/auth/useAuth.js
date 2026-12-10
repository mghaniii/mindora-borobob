import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../store'
import * as authService from './authService'
import { mergeUserState } from './authService'
import { requestAnnouncementPopup } from './services/announcementService'

export function useAuth() {
  const { state, setState, setUser, updateUser } = useStore()
  const navigate = useNavigate()

  const login = useCallback(async (credentials) => {
    const result = await authService.login(credentials)
    if (result.ok) {
      requestAnnouncementPopup()
      setState((prev) => ({
        ...prev,
        user: mergeUserState(null, result.user),
        authStatus: 'ready',
      }))
    }
    return result
  }, [setState])

  const register = useCallback(async (data) => {
    const result = await authService.register(data)
    if (result.ok) {
      requestAnnouncementPopup()
      setState((prev) => ({
        ...prev,
        user: mergeUserState(null, result.user),
        authStatus: 'ready',
      }))
    }
    return result
  }, [setState])

  const loginWithGoogle = useCallback(async () => {
    const result = await authService.loginWithGoogle()
    if (result.ok) {
      requestAnnouncementPopup()
      setState((prev) => ({
        ...prev,
        user: mergeUserState(null, result.user),
        authStatus: 'ready',
      }))
    }
    return result
  }, [setState])

  const linkGoogleAccount = useCallback(async () => {
    const result = await authService.linkGoogleAccount()
    if (result.ok) {
      setState((prev) => ({
        ...prev,
        user: result.user
          ? mergeUserState(prev.user, result.user)
          : prev.user
            ? { ...prev.user, isGoogleLinked: true }
            : null,
      }))
    }
    return result
  }, [setState])

  const logout = useCallback(() => {
    authService.logout()
    setState((prev) => ({ ...prev, user: null, authStatus: 'ready' }))
    navigate('/login', { replace: true })
  }, [setState, navigate])

  const markDiagnosticCompleted = useCallback(() => {
    setState((prev) => ({
      ...prev,
      user: prev.user
        ? { ...prev.user, hasCompletedDiagnostic: true }
        : null,
    }))
  }, [setState])

  const changePassword = useCallback(async (data) => {
    const result = await authService.changePassword(data)
    if (result.ok) {
      setState((prev) => ({
        ...prev,
        user: mergeUserState(prev.user, result.user),
      }))
    }
    return result
  }, [setState])

  const createPassword = useCallback(async (data) => {
    const result = await authService.createPassword(data)
    if (result.ok) {
      setState((prev) => ({
        ...prev,
        user: result.user
          ? mergeUserState(prev.user, { ...result.user, hasPassword: true })
          : prev.user
            ? { ...prev.user, hasPassword: true }
            : null,
      }))
    }
    return result
  }, [setState])

  return {
    user: state.user,
    authStatus: state.authStatus,
    isAuthLoading: state.authStatus === 'loading',
    isLoggedIn: Boolean(state.user),
    login,
    register,
    loginWithGoogle,
    linkGoogleAccount,
    logout,
    markDiagnosticCompleted,
    changePassword,
    createPassword,
    setUser,
    updateUser,
  }
}
