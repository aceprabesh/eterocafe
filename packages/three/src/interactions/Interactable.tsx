'use client'

import { useRef, useState, useCallback, ReactNode } from 'react'
import * as THREE from 'three'
import { useGameStore } from '@coffee-break/game-state'
import { PLAYER_CONFIG } from '@coffee-break/config'

const { INTERACTION_RANGE } = PLAYER_CONFIG

interface InteractableProps {
  id: string
  label: string
  range?: number
  highlightOnApproach?: boolean
  onInteract: () => void
  children: ReactNode
}

export function Interactable({
  id,
  label,
  range = INTERACTION_RANGE,
  highlightOnApproach = true,
  onInteract,
  children,
}: InteractableProps) {
  const [isHighlighted, setIsHighlighted] = useState(false)
  const groupRef = useRef<THREE.Group>(null)
  const playerPosition = useGameStore((s) => s.playerPosition)
  const interactionTarget = useGameStore((s) => s.interactionTarget)
  const setInteractionTarget = useGameStore((s) => s.setInteractionTarget)
  const isInteracting = useGameStore((s) => s.isInteracting)

  const checkDistance = useCallback(() => {
    if (!groupRef.current) return

    const pos = groupRef.current.position
    const dx = pos.x - playerPosition[0]
    const dz = pos.z - playerPosition[2]
    const distance = Math.sqrt(dx * dx + dz * dz)

    if (distance <= range) {
      setIsHighlighted(true)
      setInteractionTarget(id)
    } else {
      if (interactionTarget === id) {
        setIsHighlighted(false)
        setInteractionTarget(null)
      }
    }
  }, [playerPosition, range, id, interactionTarget, setInteractionTarget])

  // For now, we rely on InteractionManager to call this
  // In a more robust system, we'd use useFrame here

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        e.stopPropagation()
        if (!isInteracting && isHighlighted) {
          onInteract()
        }
      }}
    >
      {/* Highlight effect */}
      {highlightOnApproach && isHighlighted && (
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.4, 0.5, 32]} />
          <meshBasicMaterial color="#e94560" transparent opacity={0.5} />
        </mesh>
      )}
      {children}
    </group>
  )
}
