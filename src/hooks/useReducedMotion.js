import { useEffect, useState } from 'react'

export const REDUCE_MOTION_EVENT = 'immersia-reduce-motion-change'
export const REDUCE_MOTION_STORAGE_KEY = 'immersia-reduce-motion'

export function getStoredReducedMotion() {
  return window.localStorage.getItem(REDUCE_MOTION_STORAGE_KEY) === 'true'
}

export function useReducedMotion() {
  const [reduceMotion, setReduceMotion] = useState(getStoredReducedMotion)

  useEffect(() => {
    const handleChange = (event) => {
      setReduceMotion(Boolean(event.detail))
    }

    window.addEventListener(REDUCE_MOTION_EVENT, handleChange)
    return () => window.removeEventListener(REDUCE_MOTION_EVENT, handleChange)
  }, [])

  return reduceMotion
}
