'use client'

import { useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore, useCoffeeStore, DRINKS } from '@coffee-break/game-state'
import { PLAYER_CONFIG } from '@coffee-break/config'

const { INTERACTION_RANGE } = PLAYER_CONFIG

interface CoffeeMachineProps {
  position: [number, number, number]
}

export function CoffeeMachine({ position }: CoffeeMachineProps) {
  const [isHighlighted, setIsHighlighted] = useState(false)
  const ringRef = useRef<THREE.Mesh>(null)
  const steamRef = useRef<THREE.Group>(null)
  const pourRef = useRef<THREE.Mesh>(null)

  const playerPosition = useGameStore((s) => s.playerPosition)
  const setInteractionTarget = useGameStore((s) => s.setInteractionTarget)
  const interactionTarget = useGameStore((s) => s.interactionTarget)
  const setIsInteracting = useGameStore((s) => s.setInteracting)

  const coffeeState = useCoffeeStore((s) => s.state)
  const selectedDrink = useCoffeeStore((s) => s.selectedDrink)
  const progress = useCoffeeStore((s) => s.progress)
  const openSelection = useCoffeeStore((s) => s.openSelection)
  const pickup = useCoffeeStore((s) => s.pickup)

  // Animate the highlight ring
  useFrame((_, delta) => {
    if (ringRef.current && isHighlighted) {
      ringRef.current.rotation.z += delta * 2
      const scale = 1 + Math.sin(Date.now() * 0.005) * 0.1
      ringRef.current.scale.set(scale, scale, 1)
    }

    // Steam animation when brewing
    if (steamRef.current && (coffeeState === 'preparing' || coffeeState === 'pouring')) {
      steamRef.current.children.forEach((child, i) => {
        if (child.position.y > 0.5) {
          child.position.y = 0
        }
        child.position.y += delta * (0.3 + i * 0.1)
        const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial
        mat.opacity = Math.max(0, 1 - child.position.y * 2)
      })
    }

    // Pour animation
    if (pourRef.current) {
      if (coffeeState === 'pouring') {
        pourRef.current.scale.y = Math.min(1, pourRef.current.scale.y + delta * 2)
      } else if (coffeeState === 'ready') {
        pourRef.current.scale.y = 0
      }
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
    if (coffeeState === 'ready') {
      // Pick up the ready coffee
      pickup()
      console.log('[Coffee Machine] Coffee picked up!')
      setIsInteracting(true)
      setTimeout(() => setIsInteracting(false), 300)
    } else if (coffeeState === 'idle') {
      // Open selection UI
      openSelection()
      console.log('[Coffee Machine] Opening selection...')
    }
  }

  const isBrewing = coffeeState === 'preparing' || coffeeState === 'pouring'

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
        <meshStandardMaterial
          color="#2c2c2c"
          metalness={0.8}
          roughness={0.2}
          emissive={isBrewing ? '#e94560' : '#000000'}
          emissiveIntensity={isBrewing ? 0.2 : 0}
        />
      </mesh>

      {/* Top section */}
      <mesh position={[0, 1.3, 0]} castShadow>
        <boxGeometry args={[0.7, 0.3, 0.5]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Drip area / cup position */}
      <group position={[0, 0.3, 0.35]}>
        <mesh>
          <boxGeometry args={[0.6, 0.1, 0.2]} />
          <meshStandardMaterial color="#333333" />
        </mesh>

        {/* Cup (visible when ready or picked up) */}
        {(coffeeState === 'ready' || coffeeState === 'pickedUp') && (
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.06, 0.05, 0.12, 16]} />
            <meshStandardMaterial color="#f5f0e8" roughness={0.3} />
          </mesh>
        )}

        {/* Coffee liquid (visible when ready or picked up) */}
        {(coffeeState === 'ready' || coffeeState === 'pickedUp') && (
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.05, 0.04, 0.08, 16]} />
            <meshStandardMaterial color="#3c2415" roughness={0.5} />
          </mesh>
        )}

        {/* Pour stream (visible during pouring) */}
        <mesh ref={pourRef} position={[0, 0.25, 0]} scale={[1, 0, 1]}>
          <cylinderGeometry args={[0.02, 0.02, 0.15, 8]} />
          <meshStandardMaterial color="#3c2415" transparent opacity={0.8} />
        </mesh>
      </group>

      {/* Steam particles (visible during brewing) */}
      {isBrewing && (
        <group ref={steamRef} position={[0, 0.4, 0.3]}>
          {[0, 1, 2, 3, 4].map((i) => (
            <mesh key={i} position={[Math.sin(i * 1.2) * 0.05, 0, Math.cos(i * 1.2) * 0.05]}>
              <sphereGeometry args={[0.03, 8, 8]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
            </mesh>
          ))}
        </group>
      )}

      {/* Brand plate */}
      <mesh position={[0, 0.8, 0.31]}>
        <boxGeometry args={[0.4, 0.15, 0.02]} />
        <meshStandardMaterial
          color={coffeeState === 'ready' ? '#4ade80' : '#e94560'}
          metalness={0.5}
        />
      </mesh>

      {/* Status indicator light */}
      <mesh position={[0.3, 1.35, 0.26]}>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshStandardMaterial
          color={
            coffeeState === 'ready' ? '#4ade80' :
            coffeeState === 'pickedUp' ? '#fbbf24' :
            isBrewing ? '#e94560' :
            coffeeState === 'idle' ? '#22c55e' :
            '#1a1a1a'
          }
          emissive={
            coffeeState === 'ready' ? '#4ade80' :
            coffeeState === 'pickedUp' ? '#fbbf24' :
            isBrewing ? '#e94560' :
            coffeeState === 'idle' ? '#22c55e' :
            '#000000'
          }
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Progress bar (visible when brewing) */}
      {isBrewing && selectedDrink && (
        <mesh position={[0, 0.15, 0.31]}>
          <boxGeometry args={[0.4, 0.05, 0.01]} />
          <meshBasicMaterial color="#333333" />
        </mesh>
      )}
      {isBrewing && selectedDrink && (
        <mesh position={[-0.2 + (progress / 100) * 0.2, 0.15, 0.32]}>
          <boxGeometry args={[(progress / 100) * 0.4, 0.03, 0.01]} />
          <meshBasicMaterial color="#e94560" />
        </mesh>
      )}
    </group>
  )
}
