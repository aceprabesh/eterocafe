'use client'

import { useEffect } from 'react'
import { useGameStore, useCoffeeStore } from '@coffee-break/game-state'
import { useAudioStore } from '@coffee-break/audio'

export function InteractionManager() {
  const interactionTarget = useGameStore((s) => s.interactionTarget)
  const isInteracting = useGameStore((s) => s.isInteracting)
  const setInteracting = useGameStore((s) => s.setInteracting)
  const isSeated = useGameStore((s) => s.isSeated)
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
        } else if (interactionTarget.startsWith('table')) {
          if (coffeeState === 'pickedUp') {
            // Placement is handled by the Table component's onClick
            console.log('[Table] Place coffee')
          }
        } else if (interactionTarget === 'sofa' || interactionTarget === 'chair-left' || interactionTarget === 'chair-right') {
          // Seating is handled by the seat components
          console.log(`[Seat] ${interactionTarget}`)
        } else {
          console.log(`[Interaction] Interacting with: ${interactionTarget}`)
        }

        // Brief delay to prevent rapid re-interaction
        setTimeout(() => setInteracting(false), 300)
      }

      // Drinking - press E when seated and coffee is placed
      if (e.code === 'KeyE' && !interactionTarget && isSeated && coffeeState === 'placed' && !isInteracting) {
        setInteracting(true)
        useCoffeeStore.getState().consume()
        console.log('[Drinking] Enjoying coffee!')
        setTimeout(() => setInteracting(false), 300)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [interactionTarget, isInteracting, setInteracting, coffeeState, isSeated])

  return null
}
