import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  buildLatihanPerformance,
  fetchLatihanCatalog,
  fetchLatihanDailyStats,
  fetchLatihanPerformance,
} from '../services/latihanService.js'

export function useLatihanData() {
  const [items, setItems] = useState([])
  const [dailyStats, setDailyStats] = useState(null)
  const [performanceRows, setPerformanceRows] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [loadAttempt, setLoadAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    const controller = new AbortController()
    const options = { signal: controller.signal }

    Promise.all([
      fetchLatihanCatalog(options),
      fetchLatihanDailyStats(options),
      fetchLatihanPerformance(options),
    ])
      .then(([catalog, stats, performance]) => {
        if (cancelled || controller.signal.aborted) return
        setItems(catalog)
        setDailyStats(stats)
        setPerformanceRows(performance)
        setStatus('ready')
      })
      .catch((loadFailure) => {
        if (cancelled || controller.signal.aborted) return
        setError(loadFailure)
        setStatus('error')
      })

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [loadAttempt])

  const retry = useCallback(() => {
    setStatus('loading')
    setError(null)
    setItems([])
    setDailyStats(null)
    setPerformanceRows([])
    setLoadAttempt((value) => value + 1)
  }, [])

  const performance = useMemo(() => buildLatihanPerformance(performanceRows), [performanceRows])

  return {
    items,
    dailyStats,
    performance,
    status,
    error,
    errorStatus: error?.status ?? null,
    retry,
  }
}

export default useLatihanData
