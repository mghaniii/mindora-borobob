import { useState, useEffect, useCallback } from 'react'
import {
  getStreakOverview,
  getStreakWeekly,
  getStreakAchievements,
} from '../services/streakService'

export function useStreakData() {
  const [reloadKey, setReloadKey] = useState(0)
  const [state, setState] = useState({
    overview: null,
    weekly: null,
    achievements: [],
    isLoading: true,
    error: null,
  })

  useEffect(() => {
    let active = true

    Promise.all([
      getStreakOverview(),
      getStreakWeekly(),
      getStreakAchievements(),
    ])
      .then(([overview, weekly, achievements]) => {
        if (!active) return
        setState({ overview, weekly, achievements, isLoading: false, error: null })
      })
      .catch((error) => {
        if (!active) return
        setState((prev) => ({ ...prev, isLoading: false, error }))
      })

    return () => {
      active = false
    }
  }, [reloadKey])

  const refresh = useCallback(() => {
    setReloadKey((value) => value + 1)
  }, [])

  return {
    overview: state.overview,
    weekly: state.weekly,
    achievements: state.achievements,
    isLoading: state.isLoading,
    error: state.error,
    refresh,
  }
}

export default useStreakData
