import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useStore } from '../../../store'
import { getUserLevel } from '../services/dashboardService'
import { LearningLevelContext } from './LearningLevelContext'

export function LearningLevelProvider({ children }) {
  const { state } = useStore()
  const location = useLocation()
  const userId = state.user?.id ?? null
  const [result, setResult] = useState({ userId: null, level: null, error: null })
  const [refreshKey, setRefreshKey] = useState(0)

  const refresh = useCallback(() => {
    setRefreshKey((value) => value + 1)
  }, [])

  useEffect(() => {
    if (!userId) return undefined

    const controller = new AbortController()

    getUserLevel({ signal: controller.signal })
      .then((level) => {
        if (controller.signal.aborted) return
        setResult({ userId, level, error: null })
      })
      .catch((error) => {
        if (controller.signal.aborted) return
        setResult({ userId, level: null, error })
      })

    return () => controller.abort()
  }, [userId, location.pathname, refreshKey])

  const level = result.userId === userId ? result.level : null
  const error = result.userId === userId ? result.error : null
  const isLoading = Boolean(userId) && result.userId !== userId

  const value = useMemo(() => ({
    level,
    isLoading,
    error,
    refresh,
  }), [error, isLoading, level, refresh])

  return (
    <LearningLevelContext.Provider value={value}>
      {children}
    </LearningLevelContext.Provider>
  )
}
