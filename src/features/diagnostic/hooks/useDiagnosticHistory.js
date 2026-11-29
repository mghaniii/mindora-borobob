import { useEffect, useState } from 'react'
import {
  getDiagnosticSummary,
  getTopicMastery,
  getActivities,
} from '../services/diagnosticService'

const toErrorMessage = (error) => error instanceof Error
  ? error.message
  : 'Data riwayat diagnostik gagal dimuat.'

export function useDiagnosticHistory() {
  const [summary, setSummary] = useState(null)
  const [mastery, setMastery] = useState(null)
  const [activities, setActivities] = useState([])
  const [totalActivities, setTotalActivities] = useState(0)
  const [category, setCategory] = useState('all')
  const [page, setPage] = useState(1)
  const [reloadToken, setReloadToken] = useState(0)
  const [overviewStatus, setOverviewStatus] = useState('loading')
  const [activitiesStatus, setActivitiesStatus] = useState('loading')
  const [overviewError, setOverviewError] = useState(null)
  const [activitiesError, setActivitiesError] = useState(null)

  useEffect(() => {
    let cancelled = false

    const loadOverview = async () => {
      try {
        const [summaryData, masteryData] = await Promise.all([
          getDiagnosticSummary(),
          getTopicMastery(),
        ])
        if (cancelled) return
        setSummary(summaryData)
        setMastery(masteryData)
        setOverviewStatus('ready')
      } catch (error) {
        if (cancelled) return
        setOverviewError(toErrorMessage(error))
        setOverviewStatus('error')
      }
    }

    loadOverview()
    return () => {
      cancelled = true
    }
  }, [reloadToken])

  useEffect(() => {
    let cancelled = false

    const loadActivities = async () => {
      try {
        const { items, total } = await getActivities({ page, category })
        if (cancelled) return
        setActivities(items)
        setTotalActivities(total)
        setActivitiesStatus('ready')
      } catch (error) {
        if (cancelled) return
        setActivitiesError(toErrorMessage(error))
        setActivitiesStatus('error')
      }
    }

    loadActivities()
    return () => {
      cancelled = true
    }
  }, [page, category, reloadToken])

  const handleCategoryChange = (nextCategory) => {
    if (nextCategory === category) return
    setActivitiesStatus('loading')
    setActivitiesError(null)
    setActivities([])
    setTotalActivities(0)
    setCategory(nextCategory)
    setPage(1)
  }

  const goToPage = (nextPage) => {
    if (!Number.isSafeInteger(nextPage) || nextPage <= 0) return
    setActivitiesStatus('loading')
    setActivitiesError(null)
    setActivities([])
    setTotalActivities(0)
    setPage(nextPage)
  }

  const retry = () => {
    setOverviewStatus('loading')
    setActivitiesStatus('loading')
    setOverviewError(null)
    setActivitiesError(null)
    setSummary(null)
    setMastery(null)
    setActivities([])
    setTotalActivities(0)
    setReloadToken((current) => current + 1)
  }

  return {
    summary,
    mastery,
    activities,
    totalActivities,
    category,
    page,
    overviewStatus,
    activitiesStatus,
    error: overviewError || activitiesError,
    retry,
    handleCategoryChange,
    goToPage,
  }
}

export default useDiagnosticHistory
