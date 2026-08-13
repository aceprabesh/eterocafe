'use client'

import { useEffect } from 'react'
import { useGameStore, useCoffeeStore } from '@coffee-break/game-state'
import { useAudioStore } from '@coffee-break/audio'

export function InteractionManager() {
  const interactionTarget = useGameStore((s) => s.interactionTarget)
  const isInteracting = useGameStore((s) => s.isInteracting)
  const setInteracting = useGameStore((s) => s.setInteracting)
  const coffeeState = useCoffeeStore((s) => s.state)

  // Global handler for interaction key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'KeyE' && interactionTarget && !isInteracting) {
        // Prevent rapid re-interaction
        setInteracting(true)

        // Dispatch interaction based on target
        if (interactionTarget === 'coffee-machine') {
          if (coffeeState === 'ready') {
            useCoffeeStore.getState().pickup()
            console.log('[Coffee Machine] Coffee picked up!')
          }
        } else if (interactionTarget === 'radio') {
          const { isPlaying, setIsPlaying } = useAudioStore.getState()
          setIsPlaying(!isPlaying)
          console.log('[Radio] Toggled')
        } else {
          console.log(`[Interaction] Interacting with: ${interactionTarget}`)
        }

        // Brief delay to prevent rapid re-interaction
        setTimeout(() => setInteracting(false), 300)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [interactionTarget, isInteracting, setInteracting, coffeeState])

  return null
}
