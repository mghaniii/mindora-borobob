import { useCallback, useEffect, useState } from 'react'
import { fetchMaterialModules, updateMaterialProgress } from '../services/materiService.js'

export function useMaterialDetail(materialId) {
  const [detail, setDetail] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [loadAttempt, setLoadAttempt] = useState(0)
  const [isUpdating, setIsUpdating] = useState(false)
  const [updateError, setUpdateError] = useState(null)

  useEffect(() => {
    if (!materialId) return undefined

    let cancelled = false
    const load = async () => {
      try {
        const data = await fetchMaterialModules(materialId)
        if (cancelled) return
        setDetail(data)
        setStatus('ready')
      } catch (loadFailure) {
        if (cancelled) return
        setError(loadFailure)
        setStatus('error')
      }
    }
    load()

    return () => {
      cancelled = true
    }
  }, [materialId, loadAttempt])

  const retry = useCallback(() => {
    setLoadAttempt((value) => value + 1)
  }, [])

  const completeModule = useCallback(async (moduleIndex) => {
    if (!detail) return null
    setIsUpdating(true)
    setUpdateError(null)
    try {
      const progress = await updateMaterialProgress(detail.material.id, {
        completedSubtopics: moduleIndex,
      })
      const completedSubtopics = Number(progress.completedSubtopics) || 0
      setDetail((previous) => previous && ({
        ...previous,
        material: {
          ...previous.material,
          completedSubtopics,
          progress: Number(progress.progressPercentage) || 0,
          status: progress.status,
        },
        modules: previous.modules.map((item) => ({
          ...item,
          completed: item.index <= completedSubtopics,
        })),
      }))
      return progress
    } catch (failure) {
      setUpdateError(failure)
      throw failure
    } finally {
      setIsUpdating(false)
    }
  }, [detail])

  return {
    detail,
    status,
    error,
    isUpdating,
    updateError,
    retry,
    completeModule,
  }
}

export default useMaterialDetail
