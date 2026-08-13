'use client'

import { useState, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore } from '@coffee-break/game-state'
import { PLAYER_CONFIG } from '@coffee-break/config'

const { INTERACTION_RANGE } = PLAYER_CONFIG

interface ChairProps {
  position: [number, number, number]
  rotation?: [number, number, number]
  id?: string
}

export function Chair({ position, rotation, id = 'chair' }: ChairProps) {
  const [isHighlighted, setIsHighlighted] = useState(false)
  const ringRef = useRef<THREE.Mesh>(null)
  const playerPosition = useGameStore((s) => s.playerPosition)
  const setInteractionTarget = useGameStore((s) => s.setInteractionTarget)
  const interactionTarget = useGameStore((s) => s.interactionTarget)
  const isSeated = useGameStore((s) => s.isSeated)
  const seatedAt = useGameStore((s) => s.seatedAt)
  const setSeated = useGameStore((s) => s.setSeated)

  const isThisSeat = seatedAt === id

  // Animate highlight ring
  useFrame((_, delta) => {
    if (ringRef.current && isHighlighted) {
      ringRef.current.rotation.z += delta * 2
    }
  })

  // Check distance to player
  useFrame(() => {
    if (isSeated && isThisSeat) return

    const dx = position[0] - playerPosition[0]
    const dz = position[2] - playerPosition[2]
    const distance = Math.sqrt(dx * dx + dz * dz)

    if (distance <= INTERACTION_RANGE) {
      if (!isHighlighted) {
        setIsHighlighted(true)
        setInteractionTarget(id)
      }
    } else {
      if (isHighlighted && interactionTarget === id) {
        setIsHighlighted(false)
        setInteractionTarget(null)
      }
    }
  })

  const handleInteract = () => {
    if (isSeated) {
      setSeated(false, null)
      console.log(`[${id}] Stood up`)
    } else {
      setSeated(true, id)
      console.log(`[${id}] Sat down`)
    }
  }

  const rot = rotation || [0, 0, 0]

  return (
    <group position={position} rotation={rot}>
      {/* Highlight ring */}
      {isHighlighted && !isSeated && (
        <mesh ref={ringRef} position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.5, 0.65, 32]} />
          <meshBasicMaterial color="#4ade80" transparent opacity={0.6} />
        </mesh>
      )}

      {/* Seat */}
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[0.5, 0.08, 0.5]} />
        <meshStandardMaterial color="#5c4033" roughness={0.7} />
      </mesh>

      {/* Back */}
      <mesh position={[0, 0.75, -0.2]} castShadow>
        <boxGeometry args={[0.5, 0.5, 0.08]} />
        <meshStandardMaterial color="#5c4033" roughness={0.7} />
      </mesh>

      {/* Legs */}
      {[
        [-0.2, 0, -0.2],
        [0.2, 0, -0.2],
        [-0.2, 0, 0.2],
        [0.2, 0, 0.2],
      ].map((pos, i) => (
        <mesh key={i} position={[pos[0], 0.2, pos[2]]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
          <meshStandardMaterial color="#2c2c2c" metalness={0.8} />
        </mesh>
      ))}

      {/* Interactive hitbox */}
      <mesh
        position={[0, 0.5, 0]}
        onClick={handleInteract}
        visible={false}
      >
        <boxGeometry args={[0.6, 1, 0.6]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </group>
  )
}
