import { createContext, useContext } from 'react'

export const LearningLevelContext = createContext(null)

export function useLearningLevel() {
  const context = useContext(LearningLevelContext)
  if (!context) {
    throw new Error('useLearningLevel must be used within LearningLevelProvider')
  }
  return context
}
