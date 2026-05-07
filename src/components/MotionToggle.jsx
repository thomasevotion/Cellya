import { Gauge } from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  REDUCE_MOTION_EVENT,
  REDUCE_MOTION_STORAGE_KEY,
  getStoredReducedMotion,
} from '../hooks/useReducedMotion.js'

export default function MotionToggle() {
  const [reduceMotion, setReduceMotion] = useState(getStoredReducedMotion)

  useEffect(() => {
    // Le mode sobre réduit les animations et évite de charger la vidéo de fond sur la page d'accueil.
    document.body.classList.toggle('reduce-motion', reduceMotion)
    window.localStorage.setItem(REDUCE_MOTION_STORAGE_KEY, String(reduceMotion))
    window.dispatchEvent(new CustomEvent(REDUCE_MOTION_EVENT, { detail: reduceMotion }))
  }, [reduceMotion])

}
