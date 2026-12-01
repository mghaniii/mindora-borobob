import { useEffect, useState } from 'react'
import { StoreContext } from './StoreContext'
import { bootstrapSession, hasAuthToken, logout as logoutSession, purgeLegacyPersonalData } from '../features/auth/authService'

export function StoreProvider({ children }) {
  const [state, setState] = useState(() => ({
    user: null,
    authStatus: hasAuthToken() ? 'loading' : 'ready',
  }))

  useEffect(() => {
    purgeLegacyPersonalData()
    if (!hasAuthToken()) return undefined

    const controller = new AbortController()

    bootstrapSession({ signal: controller.signal })
      .then((user) => {
        if (controller.signal.aborted) return
        setState((prev) => ({ ...prev, user, authStatus: 'ready' }))
      })
      .catch((error) => {
        if (controller.signal.aborted) return
        if (error.status === 401) logoutSession()
        setState((prev) => ({ ...prev, user: null, authStatus: 'ready' }))
      })

    return () => controller.abort()
  }, [])

  return (
    <StoreContext.Provider value={{ state, setState }}>
      {children}
    </StoreContext.Provider>
  )
}
