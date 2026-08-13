'use client'

import { useState, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore, useCoffeeStore } from '@coffee-break/game-state'
import { PLAYER_CONFIG } from '@coffee-break/config'

const { INTERACTION_RANGE } = PLAYER_CONFIG

interface TableProps {
  position: [number, number, number]
  id?: string
}

export function Table({ position, id = 'table' }: TableProps) {
  const [isHighlighted, setIsHighlighted] = useState(false)
  const ringRef = useRef<THREE.Mesh>(null)
  const playerPosition = useGameStore((s) => s.playerPosition)
  const setInteractionTarget = useGameStore((s) => s.setInteractionTarget)
  const interactionTarget = useGameStore((s) => s.interactionTarget)
  const setIsInteracting = useGameStore((s) => s.setInteracting)
  const coffeeState = useCoffeeStore((s) => s.state)

  // Animate highlight ring
  useFrame((_, delta) => {
    if (ringRef.current && isHighlighted) {
      ringRef.current.rotation.z += delta * 2
    }
  })

  // Check distance to player
  useFrame(() => {
    // Only highlight if player is holding coffee
    if (coffeeState !== 'pickedUp') {
      if (isHighlighted) {
        setIsHighlighted(false)
        if (interactionTarget === id) {
          setInteractionTarget(null)
        }
      }
      return
    }

    const dx = position[0] - playerPosition[0]
    const dz = position[2] - playerPosition[2]
    const distance = Math.sqrt(dx * dx + dz * dz)

    if (distance <= INTERACTION_RANGE) {
      if (!isHighlighted) {
        setIsHighlighted(true)
        setInteractionTarget(id)
      }
    } else {
      if (isHighlighted) {
        setIsHighlighted(false)
        if (interactionTarget === id) {
          setInteractionTarget(null)
        }
      }
    }
  })

  const handleInteract = () => {
    if (coffeeState === 'pickedUp') {
      // Place the coffee on the table
      useCoffeeStore.getState().place([position[0], 0.52, position[2]], id)
      setIsInteracting(true)
      console.log('[Table] Coffee placed!')
      setTimeout(() => setIsInteracting(false), 300)
    }
  }

  return (
    <group position={position}>
      {/* Highlight ring (only when holding coffee) */}
      {isHighlighted && coffeeState === 'pickedUp' && (
        <mesh ref={ringRef} position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.5, 0.65, 32]} />
          <meshBasicMaterial color="#4ade80" transparent opacity={0.6} />
        </mesh>
      )}

      {/* Table top */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow onClick={handleInteract}>
        <cylinderGeometry args={[0.6, 0.6, 0.05, 32]} />
        <meshStandardMaterial color="#5c4033" roughness={0.6} />
      </mesh>

      {/* Leg */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.4, 16]} />
        <meshStandardMaterial color="#2c2c2c" metalness={0.8} />
      </mesh>

      {/* Base */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.04, 32]} />
        <meshStandardMaterial color="#2c2c2c" metalness={0.8} />
      </mesh>

      {/* Placed coffee (if coffee is placed here) */}
      {coffeeState === 'placed' && (
        <group position={[0, 0.52, 0]}>
          <mesh>
            <cylinderGeometry args={[0.05, 0.04, 0.1, 16]} />
            <meshStandardMaterial color="#f5f0e8" roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.04, 0.035, 0.06, 16]} />
            <meshStandardMaterial color="#3c2415" roughness={0.5} />
          </mesh>
        </group>
      )}
    </group>
  )
}
