import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../../auth'
import { useStore } from '../../../store'
import {
  fetchDiagnosticSummary,
  fetchProfile,
  patchPreferences,
  patchProfile,
} from '../services/profileService'

const toErrorMessage = (error) => error?.data?.message || 'Data profil gagal dimuat.'

export function useProfileData() {
  const { user, logout } = useAuth()
  const { setState } = useStore()
  const userId = user?.id ?? null
  const [reloadKey, setReloadKey] = useState(0)
  const [data, setData] = useState({
    userId: null,
    profile: null,
    diagnostic: null,
    status: 'loading',
    error: null,
  })

  useEffect(() => {
    if (!userId) return undefined

    const controller = new AbortController()
    const options = { signal: controller.signal }

    Promise.all([
      fetchProfile(options),
      fetchDiagnosticSummary(options).then((response) => response.data),
    ])
      .then(([profile, diagnostic]) => {
        if (controller.signal.aborted) return
        setData({ userId, profile, diagnostic, status: 'ready', error: null })
      })
      .catch((error) => {
        if (controller.signal.aborted) return
        if (error.status === 401) logout()
        setData((prev) => ({ ...prev, userId, status: 'error', error: toErrorMessage(error) }))
      })

    return () => controller.abort()
  }, [userId, reloadKey, logout])

  const retry = useCallback(() => {
    setReloadKey((value) => value + 1)
  }, [])

  const updateProfile = useCallback(async (values) => {
    try {
      const updatedUser = await patchProfile(values)
      setData((prev) => ({
        ...prev,
        profile: prev.profile ? { ...prev.profile, user: updatedUser } : prev.profile,
      }))
      setState((prev) => ({ ...prev, user: updatedUser }))
      return { ok: true }
    } catch (error) {
      return {
        ok: false,
        field: error?.data?.field,
        error: toErrorMessage(error),
      }
    }
  }, [setState])

  const updatePreferences = useCallback(async (values) => {
    try {
      const updatedUser = await patchPreferences(values)
      setData((prev) => ({
        ...prev,
        profile: prev.profile ? { ...prev.profile, user: updatedUser } : prev.profile,
      }))
      setState((prev) => ({ ...prev, user: updatedUser }))
      return { ok: true }
    } catch (error) {
      return { ok: false, error: toErrorMessage(error) }
    }
  }, [setState])

  const isCurrentUser = data.userId === userId

  return {
    profile: isCurrentUser ? data.profile : null,
    diagnostic: isCurrentUser ? data.diagnostic : null,
    stats: isCurrentUser ? data.profile?.stats : null,
    status: userId && !isCurrentUser ? 'loading' : data.status,
    error: isCurrentUser ? data.error : null,
    retry,
    updateProfile,
    updatePreferences,
  }
}
