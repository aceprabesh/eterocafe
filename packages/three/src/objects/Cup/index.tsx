'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore, useCoffeeStore } from '@coffee-break/game-state'

interface CupProps {
  position?: [number, number, number]
  visible?: boolean
  isHeld?: boolean
  placedAt?: string | null
}

export function Cup({ position = [0, 0, 0], visible = true, isHeld = false, placedAt }: CupProps) {
  const groupRef = useRef<THREE.Group>(null)
  const coffeeState = useCoffeeStore((s) => s.state)
  const carriedObject = useGameStore((s) => s.carriedObject)
  const playerPosition = useGameStore((s) => s.playerPosition)
  const setCarriedObject = useGameStore((s) => s.setCarriedObject)

  // Animate held cup to follow camera/player
  useFrame(() => {
    if (isHeld && groupRef.current) {
      // Position cup in front of player camera
      groupRef.current.position.set(
        playerPosition[0],
        playerPosition[1] + 0.1,
        playerPosition[2] - 0.4
      )
    }
  })

  // Coffee states where cup is visible on counter
  const isOnCounter = coffeeState === 'ready' || coffeeState === 'placed'
  const isEmpty = coffeeState === 'consumed'

  if (!visible || (!isOnCounter && !isEmpty)) return null

  return (
    <group ref={groupRef} position={position}>
      {/* Cup body */}
      <mesh castShadow>
        <cylinderGeometry args={[0.06, 0.05, 0.12, 16]} />
        <meshStandardMaterial color="#f5f0e8" roughness={0.3} />
      </mesh>

      {/* Coffee liquid (only if not empty) */}
      {!isEmpty && (
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.05, 0.04, 0.08, 16]} />
          <meshStandardMaterial color="#3c2415" roughness={0.5} />
        </mesh>
      )}
    </group>
  )
}

// Held cup component - renders cup attached to player view
export function HeldCup() {
  const groupRef = useRef<THREE.Group>(null)
  const coffeeState = useCoffeeStore((s) => s.state)
  const playerPosition = useGameStore((s) => s.playerPosition)
  const playerRotation = useGameStore((s) => s.playerRotation)

  useFrame(() => {
    if (groupRef.current && coffeeState === 'pickedUp') {
      // Position in front of camera, offset by player rotation
      const offsetX = Math.sin(playerRotation) * 0.3
      const offsetZ = -Math.cos(playerRotation) * 0.3

      groupRef.current.position.set(
        playerPosition[0] + offsetX,
        playerPosition[1] - 0.1,
        playerPosition[2] + offsetZ
      )

      // Tilt cup slightly forward
      groupRef.current.rotation.x = -0.3
    }
  })

  if (coffeeState !== 'pickedUp') return null

  return (
    <group ref={groupRef}>
      {/* Cup body */}
      <mesh>
        <cylinderGeometry args={[0.05, 0.04, 0.1, 16]} />
        <meshStandardMaterial color="#f5f0e8" roughness={0.3} />
      </mesh>

      {/* Coffee */}
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.04, 0.035, 0.06, 16]} />
        <meshStandardMaterial color="#3c2415" roughness={0.5} />
      </mesh>
    </group>
  )
}
