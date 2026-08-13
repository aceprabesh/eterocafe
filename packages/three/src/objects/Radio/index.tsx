'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore } from '@coffee-break/game-state'
import { PLAYER_CONFIG } from '@coffee-break/config'
import { useAudioStore } from '@coffee-break/audio'

const { INTERACTION_RANGE } = PLAYER_CONFIG

interface RadioProps {
  position: [number, number, number]
}

export function Radio({ position }: RadioProps) {
  const [isHighlighted, setIsHighlighted] = useState(false)
  const ringRef = useRef<THREE.Mesh>(null)
  const dialRef = useRef<THREE.Mesh>(null)
  const playerPosition = useGameStore((s) => s.playerPosition)
  const setInteractionTarget = useGameStore((s) => s.setInteractionTarget)
  const interactionTarget = useGameStore((s) => s.interactionTarget)
  const setIsInteracting = useGameStore((s) => s.setInteracting)
  const { isPlaying, setIsPlaying, currentStation } = useAudioStore()

  // Animate highlight ring
  useFrame((_, delta) => {
    if (ringRef.current && isHighlighted) {
      ringRef.current.rotation.z += delta * 2
    }
    if (dialRef.current) {
      const rotation = isPlaying ? dialRef.current.rotation.z + delta * 5 : dialRef.current.rotation.z
      dialRef.current.rotation.z = rotation % (Math.PI * 2)
    }
  })

  // Check distance
  useFrame(() => {
    const dx = position[0] - playerPosition[0]
    const dz = position[2] - playerPosition[2]
    const distance = Math.sqrt(dx * dx + dz * dz)

    if (distance <= INTERACTION_RANGE) {
      if (!isHighlighted) {
        setIsHighlighted(true)
        setInteractionTarget('radio')
      }
    } else {
      if (isHighlighted) {
        setIsHighlighted(false)
        if (interactionTarget === 'radio') {
          setInteractionTarget(null)
        }
      }
    }
  })

  const handleInteract = () => {
    console.log(`[Radio] Toggled. Station: ${currentStation}, Playing: ${!isPlaying}`)
    setIsPlaying(!isPlaying)
    setIsInteracting(true)
    setTimeout(() => setIsInteracting(false), 300)
  }

  return (
    <group position={position}>
      {/* Highlight ring */}
      {isHighlighted && (
        <mesh ref={ringRef} position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.5, 0.65, 32]} />
          <meshBasicMaterial color="#e94560" transparent opacity={0.6} />
        </mesh>
      )}

      {/* Body */}
      <mesh castShadow onClick={handleInteract}>
        <boxGeometry args={[0.6, 0.4, 0.25]} />
        <meshStandardMaterial color="#2c2c2c" roughness={0.3} />
      </mesh>

      {/* Speaker grille */}
      <mesh position={[0, 0, 0.13]}>
        <boxGeometry args={[0.4, 0.25, 0.02]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Dial */}
      <mesh ref={dialRef} position={[0.2, 0.05, 0.13]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.02, 16]} />
        <meshStandardMaterial color={isPlaying ? '#4ade80' : '#e94560'} />
      </mesh>

      {/* Power indicator */}
      <mesh position={[-0.2, 0.1, 0.13]}>
        <sphereGeometry args={[0.02, 16, 16]} />
        <meshStandardMaterial
          color={isPlaying ? '#4ade80' : '#1a1a1a'}
          emissive={isPlaying ? '#4ade80' : '#000000'}
          emissiveIntensity={isPlaying ? 0.8 : 0}
        />
      </mesh>
    </group>
  )
}
