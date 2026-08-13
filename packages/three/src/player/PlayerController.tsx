'use client'

import { useRef, useEffect, useCallback } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGameStore } from '@coffee-break/game-state'
import { PLAYER_CONFIG, ROOM_CONFIG } from '@coffee-break/config'
import * as THREE from 'three'

const { HEIGHT, SPEED, MOUSE_SENSITIVITY } = PLAYER_CONFIG
const { WIDTH, DEPTH } = ROOM_CONFIG

const WALL_PADDING = 0.5

export function PlayerController() {
  const { camera, gl } = useThree()
  const setPlayerPosition = useGameStore((s) => s.setPlayerPosition)
  const setPlayerRotation = useGameStore((s) => s.setPlayerRotation)
  const isInteracting = useGameStore((s) => s.isInteracting)

  const moveState = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
  })

  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'))
  const velocity = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())

  const isLocked = useRef(false)

  const lockPointer = useCallback(() => {
    gl.domElement.requestPointerLock()
  }, [gl])

  const onPointerLockChange = useCallback(() => {
    isLocked.current = document.pointerLockElement === gl.domElement
  }, [gl])

  const onMouseMove = useCallback((event: MouseEvent) => {
    if (!isLocked.current) return

    euler.current.setFromQuaternion(camera.quaternion)
    euler.current.y -= event.movementX * MOUSE_SENSITIVITY
    euler.current.x -= event.movementY * MOUSE_SENSITIVITY
    euler.current.x = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, euler.current.x))
    camera.quaternion.setFromEuler(euler.current)
  }, [camera])

  const onKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.repeat) return
    switch (event.code) {
      case 'KeyW':
      case 'ArrowUp':
        moveState.current.forward = true
        break
      case 'KeyS':
      case 'ArrowDown':
        moveState.current.backward = true
        break
      case 'KeyA':
      case 'ArrowLeft':
        moveState.current.left = true
        break
      case 'KeyD':
      case 'ArrowRight':
        moveState.current.right = true
        break
    }
  }, [])

  const onKeyUp = useCallback((event: KeyboardEvent) => {
    switch (event.code) {
      case 'KeyW':
      case 'ArrowUp':
        moveState.current.forward = false
        break
      case 'KeyS':
      case 'ArrowDown':
        moveState.current.backward = false
        break
      case 'KeyA':
      case 'ArrowLeft':
        moveState.current.left = false
        break
      case 'KeyD':
      case 'ArrowRight':
        moveState.current.right = false
        break
    }
  }, [])

  useEffect(() => {
    document.addEventListener('pointerlockchange', onPointerLockChange)
    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('keyup', onKeyUp)
    gl.domElement.addEventListener('click', lockPointer)

    return () => {
      document.removeEventListener('pointerlockchange', onPointerLockChange)
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('keyup', onKeyUp)
      gl.domElement.removeEventListener('click', lockPointer)
    }
  }, [gl, onPointerLockChange, onMouseMove, onKeyDown, onKeyUp, lockPointer])

  // Set initial camera position
  useEffect(() => {
    camera.position.set(0, HEIGHT, 5)
    camera.rotation.set(0, 0, 0)
  }, [camera])

  useFrame((_, delta) => {
    if (isInteracting) return

    const { forward, backward, left, right } = moveState.current

    direction.current.z = Number(backward) - Number(forward)
    direction.current.x = Number(right) - Number(left)
    direction.current.normalize()

    // Apply movement in camera direction
    const cameraDirection = new THREE.Vector3()
    camera.getWorldDirection(cameraDirection)
    cameraDirection.y = 0
    cameraDirection.normalize()

    const worldRight = new THREE.Vector3()
    worldRight.crossVectors(cameraDirection, new THREE.Vector3(0, 1, 0)).normalize()

    velocity.current.set(0, 0, 0)

    if (forward || backward) {
      velocity.current.addScaledVector(cameraDirection, direction.current.z * SPEED * delta)
    }
    if (left || right) {
      velocity.current.addScaledVector(worldRight, direction.current.x * SPEED * delta)
    }

    // Calculate new position
    const newPos = camera.position.clone().add(velocity.current)

    // Clamp to room bounds
    newPos.x = Math.max(-WIDTH / 2 + WALL_PADDING, Math.min(WIDTH / 2 - WALL_PADDING, newPos.x))
    newPos.z = Math.max(-DEPTH / 2 + WALL_PADDING, Math.min(DEPTH / 2 - WALL_PADDING, newPos.z))
    newPos.y = HEIGHT

    camera.position.copy(newPos)
    setPlayerPosition([newPos.x, newPos.y, newPos.z])
    setPlayerRotation(euler.current.y)
  })

  return null
}
