import { useCallback, useEffect, useState } from 'react'
import { StoreContext } from './StoreContext'
import {
  bootstrapSession,
  clearAuthStorage,
  hasAuthToken,
  mergeUserState,
  purgeLegacyPersonalData,
} from '../features/auth/authService'

export function StoreProvider({ children }) {
  const [state, setState] = useState(() => ({
    user: null,
    authStatus: hasAuthToken() ? 'loading' : 'ready',
  }))

  const setUser = useCallback((nextUser) => {
    setState((prev) => ({
      ...prev,
      user: typeof nextUser === 'function' ? nextUser(prev.user) : nextUser,
    }))
  }, [])

  const updateUser = useCallback((nextUser) => {
    setState((prev) => ({
      ...prev,
      user: mergeUserState(prev.user, nextUser),
    }))
  }, [])

  useEffect(() => {
    purgeLegacyPersonalData()
    if (!hasAuthToken()) return undefined

    const controller = new AbortController()

    bootstrapSession({ signal: controller.signal })
      .then((user) => {
        if (controller.signal.aborted) return
        setState((prev) => ({
          ...prev,
          user: mergeUserState(null, user),
          authStatus: 'ready',
        }))
      })
      .catch((error) => {
        if (controller.signal.aborted) return
        if (error.status === 401) clearAuthStorage()
        setState((prev) => ({ ...prev, user: null, authStatus: 'ready' }))
      })

    return () => controller.abort()
  }, [])

  return (
    <StoreContext.Provider value={{ state, setState, setUser, updateUser }}>
      {children}
    </StoreContext.Provider>
  )
}
