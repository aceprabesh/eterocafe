'use client'

import { useEffect, useRef } from 'react'
import { useGameStore, useCoffeeStore } from '@coffee-break/game-state'
import { useAudioStore } from '@coffee-break/audio'
import * as THREE from 'three'

// Store table positions for placement
const tablePositions: Record<string, [number, number, number]> = {
  'coffee-table': [0, 0.52, 2],
}

export function InteractionManager() {
  const interactionTarget = useGameStore((s) => s.interactionTarget)
  const isInteracting = useGameStore((s) => s.isInteracting)
  const setInteracting = useGameStore((s) => s.setInteracting)
  const isSeated = useGameStore((s) => s.isSeated)
  const coffeeState = useCoffeeStore((s) => s.state)
  const placedAt = useCoffeeStore((s) => s.placedAt)

  // Track last table target for E-key placement
  const lastTableTarget = useRef<string | null>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'KeyE' && !isInteracting) {
        setInteracting(true)

        if (interactionTarget) {
          // E pressed with an interaction target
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
              // Place coffee at table position
              const pos = tablePositions[interactionTarget]
              if (pos) {
                useCoffeeStore.getState().place(pos, interactionTarget)
                console.log('[Table] Coffee placed!')
              }
            }
          }
          // Seat interactions handled by seat components
        } else if (coffeeState === 'placed' && isSeated) {
          // Drink when seated with placed coffee and no target
          useCoffeeStore.getState().consume()
          console.log('[Drinking] Enjoying coffee!')
        }

        setTimeout(() => setInteracting(false), 300)
      }

      if (e.code === 'Escape') {
        if (isSeated) {
          useGameStore.getState().setSeated(false, null)
          console.log('[Seat] Stood up')
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [interactionTarget, isInteracting, setInteracting, coffeeState, isSeated])

  return null
}
