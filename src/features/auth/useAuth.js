import { useCallback } from 'react'
import { useStore } from '../../store'
import * as authService from './authService'

export function useAuth() {
  const { state, setState } = useStore()

  const login = useCallback(async (credentials) => {
    const result = await authService.login(credentials)
    if (result.ok) {
      setState((prev) => ({ ...prev, user: result.user, authStatus: 'ready' }))
    }
    return result
  }, [setState])

  const register = useCallback(async (data) => {
    const result = await authService.register(data)
    if (result.ok) {
      setState((prev) => ({ ...prev, user: result.user, authStatus: 'ready' }))
    }
    return result
  }, [setState])

  const logout = useCallback(() => {
    authService.logout()
    setState((prev) => ({ ...prev, user: null, authStatus: 'ready' }))
  }, [setState])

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
      setState((prev) => ({ ...prev, user: result.user }))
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
    logout,
    markDiagnosticCompleted,
    changePassword,
  }
}
