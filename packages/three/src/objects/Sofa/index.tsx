'use client'

import { useState, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore, useCoffeeStore } from '@coffee-break/game-state'
import { PLAYER_CONFIG } from '@coffee-break/config'

const { INTERACTION_RANGE } = PLAYER_CONFIG

interface SofaProps {
  position: [number, number, number]
  rotation?: [number, number, number]
}

export function Sofa({ position, rotation }: SofaProps) {
  const [isHighlighted, setIsHighlighted] = useState(false)
  const ringRef = useRef<THREE.Mesh>(null)
  const playerPosition = useGameStore((s) => s.playerPosition)
  const setInteractionTarget = useGameStore((s) => s.setInteractionTarget)
  const interactionTarget = useGameStore((s) => s.interactionTarget)
  const isSeated = useGameStore((s) => s.isSeated)
  const seatedAt = useGameStore((s) => s.seatedAt)
  const setSeated = useGameStore((s) => s.setSeated)
  const coffeeState = useCoffeeStore((s) => s.state)

  const isThisSeat = seatedAt === 'sofa'

  // Animate highlight ring
  useFrame((_, delta) => {
    if (ringRef.current && isHighlighted) {
      ringRef.current.rotation.z += delta * 2
    }
  })

  // Check distance to player
  useFrame(() => {
    if (isSeated && isThisSeat) return // Skip if player is seated at this seat

    const dx = position[0] - playerPosition[0]
    const dz = position[2] - playerPosition[2]
    const distance = Math.sqrt(dx * dx + dz * dz)

    if (distance <= INTERACTION_RANGE) {
      if (!isHighlighted) {
        setIsHighlighted(true)
        setInteractionTarget('sofa')
      }
    } else {
      if (isHighlighted && interactionTarget === 'sofa') {
        setIsHighlighted(false)
        setInteractionTarget(null)
      }
    }
  })

  const handleInteract = () => {
    if (isSeated) {
      // Stand up
      setSeated(false, null)
      console.log('[Sofa] Stood up')
    } else {
      // Sit down
      setSeated(true, 'sofa')
      console.log('[Sofa] Sat down')
    }
  }

  const rot = rotation || [0, 0, 0]

  return (
    <group position={position} rotation={rot}>
      {/* Highlight ring (only when not seated) */}
      {isHighlighted && !isSeated && (
        <mesh ref={ringRef} position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.5, 1.65, 32]} />
          <meshBasicMaterial color="#4ade80" transparent opacity={0.6} />
        </mesh>
      )}

      {/* Base */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <boxGeometry args={[2.5, 0.5, 1]} />
        <meshStandardMaterial color="#4a4a4a" roughness={0.8} />
      </mesh>

      {/* Back */}
      <mesh position={[0, 0.7, -0.4]} castShadow>
        <boxGeometry args={[2.5, 0.6, 0.3]} />
        <meshStandardMaterial color="#4a4a4a" roughness={0.8} />
      </mesh>

      {/* Left arm */}
      <mesh position={[-1.2, 0.5, 0]} castShadow>
        <boxGeometry args={[0.2, 0.5, 1]} />
        <meshStandardMaterial color="#4a4a4a" roughness={0.8} />
      </mesh>

      {/* Right arm */}
      <mesh position={[1.2, 0.5, 0]} castShadow>
        <boxGeometry args={[0.2, 0.5, 1]} />
        <meshStandardMaterial color="#4a4a4a" roughness={0.8} />
      </mesh>

      {/* Cushions */}
      <mesh position={[-0.6, 0.55, 0.05]} castShadow>
        <boxGeometry args={[0.8, 0.15, 0.8]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.9} />
      </mesh>
      <mesh position={[0.6, 0.55, 0.05]} castShadow>
        <boxGeometry args={[0.8, 0.15, 0.8]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.9} />
      </mesh>

      {/* Decorative pillows */}
      <mesh position={[-1, 0.65, 0.2]} castShadow>
        <boxGeometry args={[0.3, 0.25, 0.1]} />
        <meshStandardMaterial color="#e94560" roughness={0.9} />
      </mesh>
      <mesh position={[1, 0.65, 0.2]} castShadow>
        <boxGeometry args={[0.3, 0.25, 0.1]} />
        <meshStandardMaterial color="#16213e" roughness={0.9} />
      </mesh>

      {/* Interactive hitbox */}
      <mesh
        position={[0, 0.5, 0]}
        onClick={handleInteract}
        visible={false}
      >
        <boxGeometry args={[2.5, 1, 1]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </group>
  )
}
