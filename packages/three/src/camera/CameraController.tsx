'use client'

import { useRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface CameraControllerProps {
  targetPosition?: [number, number, number]
  lookAt?: [number, number, number]
  smooth?: boolean
}

export function CameraController({ targetPosition, lookAt, smooth = true }: CameraControllerProps) {
  const { camera } = useThree()
  const targetRef = useRef(new THREE.Vector3())

  useFrame(() => {
    if (targetPosition && smooth) {
      const target = new THREE.Vector3(...targetPosition)
      camera.position.lerp(target, 0.1)
    }

    if (lookAt) {
      targetRef.current.set(...lookAt)
      camera.lookAt(targetRef.current)
    }
  })

  return null
}
