'use client'

import { useEffect } from 'react'
import { useGameStore } from '@coffee-break/game-state'

export function InteractionManager() {
  const interactionTarget = useGameStore((s) => s.interactionTarget)
  const isInteracting = useGameStore((s) => s.isInteracting)
  const setInteracting = useGameStore((s) => s.setInteracting)

  // Global handler for interaction key - individual objects handle their own range checking
  // and set interactionTarget when player is in range. This manager just handles the E key press.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'KeyE' && interactionTarget && !isInteracting) {
        console.log(`[Interaction] Interacting with: ${interactionTarget}`)
        setInteracting(true)
        // Brief delay to prevent rapid re-interaction
        setTimeout(() => setInteracting(false), 300)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [interactionTarget, isInteracting, setInteracting])

  return null
}
