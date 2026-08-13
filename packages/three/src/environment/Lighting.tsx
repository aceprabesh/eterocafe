'use client'

import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'

export function Lighting() {
  const { scene } = useThree()

  useEffect(() => {
    scene.background = null // Allow transparent background
  }, [scene])

  return (
    <>
      {/* Ambient light for base illumination */}
      <ambientLight intensity={0.4} color="#fff5e6" />

      {/* Main directional light (simulating window light) */}
      <directionalLight
        position={[5, 8, 5]}
        intensity={0.8}
        color="#fff8f0"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0001}
      />

      {/* Warm fill light from windows */}
      <pointLight
        position={[0, 3, -4]}
        intensity={0.5}
        color="#fff0e0"
        distance={10}
        decay={2}
      />

      {/* Floor lamp light */}
      <pointLight
        position={[5, 1.8, 0]}
        intensity={0.3}
        color="#fff5e6"
        distance={5}
        decay={2}
      />

      {/* Subtle blue from outside (through window) */}
      <pointLight
        position={[0, 2, -6]}
        intensity={0.2}
        color="#87CEEB"
        distance={8}
        decay={2}
      />

      {/* Coffee machine area light */}
      <spotLight
        position={[-4, 3, -3]}
        angle={0.5}
        penumbra={0.5}
        intensity={0.4}
        color="#fff5e6"
        castShadow={false}
      />
    </>
  )
}
