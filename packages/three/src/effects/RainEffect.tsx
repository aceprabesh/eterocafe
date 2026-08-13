'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useUIStore } from '@coffee-break/game-state'

const RAIN_PARTICLE_COUNT = 150

interface RainProps {
  visible: boolean
}

export function Rain({ visible }: RainProps) {
  const pointsRef = useRef<THREE.Points>(null)
  const mood = useUIStore((s) => s.mood)
  const velocitiesRef = useRef<Float32Array>(new Float32Array(RAIN_PARTICLE_COUNT))

  const positions = useMemo(() => {
    const pos = new Float32Array(RAIN_PARTICLE_COUNT * 3)
    const vel = velocitiesRef.current
    for (let i = 0; i < RAIN_PARTICLE_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = Math.random() * 10
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15 - 3
      vel[i] = 0.5 + Math.random() * 0.5
    }
    return pos
  }, [])

  useFrame((_, delta) => {
    if (!pointsRef.current || !visible || mood !== 'rainy') return

    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array
    const vel = velocitiesRef.current

    for (let i = 0; i < RAIN_PARTICLE_COUNT; i++) {
      positions[i * 3 + 1] -= vel[i] * delta * 5
      if (positions[i * 3 + 1] < 0) {
        positions[i * 3 + 1] = 10
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  if (!visible || mood !== 'rainy') return null

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <float32BufferAttribute
          attach="attributes-position"
          count={RAIN_PARTICLE_COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#8899aa" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}
