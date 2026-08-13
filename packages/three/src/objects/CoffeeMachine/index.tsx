'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore } from '@coffee-break/game-state'
import { PLAYER_CONFIG } from '@coffee-break/config'

const { INTERACTION_RANGE } = PLAYER_CONFIG

interface CoffeeMachineProps {
  position: [number, number, number]
}

export function CoffeeMachine({ position }: CoffeeMachineProps) {
  const [isHighlighted, setIsHighlighted] = useState(false)
  const ringRef = useRef<THREE.Mesh>(null)
  const playerPosition = useGameStore((s) => s.playerPosition)
  const setInteractionTarget = useGameStore((s) => s.setInteractionTarget)
  const interactionTarget = useGameStore((s) => s.interactionTarget)
  const setIsInteracting = useGameStore((s) => s.setInteracting)

  // Animate the highlight ring
  useFrame((_, delta) => {
    if (ringRef.current && isHighlighted) {
      ringRef.current.rotation.z += delta * 2
      const scale = 1 + Math.sin(Date.now() * 0.005) * 0.1
      ringRef.current.scale.set(scale, scale, 1)
    }
  })

  // Check distance to player
  useFrame(() => {
    const dx = position[0] - playerPosition[0]
    const dz = position[2] - playerPosition[2]
    const distance = Math.sqrt(dx * dx + dz * dz)

    if (distance <= INTERACTION_RANGE) {
      if (!isHighlighted) {
        setIsHighlighted(true)
        setInteractionTarget('coffee-machine')
      }
    } else {
      if (isHighlighted) {
        setIsHighlighted(false)
        if (interactionTarget === 'coffee-machine') {
          setInteractionTarget(null)
        }
      }
    }
  })

  const handleInteract = () => {
    console.log('[Coffee Machine] Interacted! Brewing system coming in Phase 2.')
    setIsInteracting(true)
    setTimeout(() => setIsInteracting(false), 500)
  }

  return (
    <group position={position}>
      {/* Highlight ring */}
      {isHighlighted && (
        <mesh ref={ringRef} position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.6, 0.75, 32]} />
          <meshBasicMaterial color="#e94560" transparent opacity={0.6} />
        </mesh>
      )}

      {/* Machine body */}
      <mesh position={[0, 0.6, 0]} castShadow onClick={handleInteract}>
        <boxGeometry args={[0.8, 1.2, 0.6]} />
        <meshStandardMaterial color="#2c2c2c" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Top section */}
      <mesh position={[0, 1.3, 0]} castShadow>
        <boxGeometry args={[0.7, 0.3, 0.5]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Drip area */}
      <mesh position={[0, 0.3, 0.35]}>
        <boxGeometry args={[0.6, 0.1, 0.2]} />
        <meshStandardMaterial color="#333333" />
      </mesh>

      {/* Brand plate */}
      <mesh position={[0, 0.8, 0.31]}>
        <boxGeometry args={[0.4, 0.15, 0.02]} />
        <meshStandardMaterial color="#e94560" metalness={0.5} />
      </mesh>

      {/* Interactive indicator - small light */}
      <mesh position={[0.3, 1.35, 0.26]}>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshStandardMaterial
          color={isHighlighted ? '#4ade80' : '#1a1a1a'}
          emissive={isHighlighted ? '#4ade80' : '#000000'}
          emissiveIntensity={isHighlighted ? 1 : 0}
        />
      </mesh>
    </group>
  )
}
