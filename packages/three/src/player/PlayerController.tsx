'use client'

import { useRef, useEffect, useCallback } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGameStore, useCoffeeStore } from '@coffee-break/game-state'
import { PLAYER_CONFIG, ROOM_CONFIG } from '@coffee-break/config'
import * as THREE from 'three'

const { HEIGHT, SPEED, MOUSE_SENSITIVITY } = PLAYER_CONFIG
const { WIDTH, DEPTH } = ROOM_CONFIG

const WALL_PADDING = 0.5

// Seated camera positions
const SEAT_POSITIONS: Record<string, [number, number, number]> = {
  sofa: [3, 1.0, 2.8], // Adjusted for sofa position
}

export function PlayerController() {
  const { camera, gl } = useThree()
  const setPlayerPosition = useGameStore((s) => s.setPlayerPosition)
  const setPlayerRotation = useGameStore((s) => s.setPlayerRotation)
  const isInteracting = useGameStore((s) => s.isInteracting)
  const isSeated = useGameStore((s) => s.isSeated)
  const seatedAt = useGameStore((s) => s.seatedAt)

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
  const preSeatRotation = useRef(0)

  const lockPointer = useCallback(() => {
    gl.domElement.requestPointerLock()
  }, [gl])

  const onPointerLockChange = useCallback(() => {
    isLocked.current = document.pointerLockElement === gl.domElement
  }, [gl])

  const onMouseMove = useCallback((event: MouseEvent) => {
    if (!isLocked.current) return
    if (isSeated) return // No looking around when seated

    euler.current.setFromQuaternion(camera.quaternion)
    euler.current.y -= event.movementX * MOUSE_SENSITIVITY
    euler.current.x -= event.movementY * MOUSE_SENSITIVITY
    euler.current.x = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, euler.current.x))
    camera.quaternion.setFromEuler(euler.current)
  }, [camera, isSeated])

  const onKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.repeat) return
    if (isSeated) {
      // Allow standing up with movement keys or ESC
      if (event.code === 'KeyW' || event.code === 'KeyS' || event.code === 'Escape') {
        useGameStore.getState().setSeated(false, null)
        // Restore rotation
        euler.current.y = preSeatRotation.current
        camera.quaternion.setFromEuler(euler.current)
      }
      return
    }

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
  }, [camera, isSeated])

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

  // Handle sitting transitions
  useEffect(() => {
    if (isSeated && seatedAt && SEAT_POSITIONS[seatedAt]) {
      const seatPos = SEAT_POSITIONS[seatedAt]
      // Save current rotation before sitting
      preSeatRotation.current = euler.current.y
      // Move to seat position
      camera.position.set(seatPos[0], seatPos[1], seatPos[2])
      // Look slightly forward/down
      euler.current.x = -0.2 // Slight downward look
      camera.quaternion.setFromEuler(euler.current)
      // Exit pointer lock when sitting
      if (document.pointerLockElement) {
        document.exitPointerLock()
      }
    }
  }, [isSeated, seatedAt, camera])

  useFrame((_, delta) => {
    // Skip movement when interacting
    if (isInteracting) return

    // Handle seated state
    if (isSeated) {
      // Keep updating position in store but don't allow movement
      if (seatedAt && SEAT_POSITIONS[seatedAt]) {
        const seatPos = SEAT_POSITIONS[seatedAt]
        setPlayerPosition([seatPos[0], seatPos[1], seatPos[2]])
      }
      setPlayerRotation(euler.current.y)
      return
    }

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
