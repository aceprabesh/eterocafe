'use client'

import * as THREE from 'three'
import { ROOM_CONFIG } from '@coffee-break/config'
import { CoffeeMachine } from '../../objects/CoffeeMachine'
import { Sofa } from '../../objects/Sofa'
import { Table } from '../../objects/Table'
import { Chair } from '../../objects/Chair'
import { Radio } from '../../objects/Radio'

const { WIDTH, DEPTH, HEIGHT } = ROOM_CONFIG

export function CoffeeLounge() {
  return (
    <group>
      {/* Room Structure */}
      <Floor />
      <Walls />
      <Ceiling />
      <Windows />

      {/* Furniture */}
      <CoffeeMachine position={[-4, 0, -4]} />
      <Counter position={[-4, 0.5, -3.5]} />

      {/* Seating Area */}
      <Sofa position={[3, 0, 2]} rotation={[0, Math.PI, 0]} />
      <Table position={[0, 0, 2]} id="coffee-table" />
      <Chair position={[-1.5, 0, 2]} rotation={[0, Math.PI / 2, 0]} id="chair-left" />
      <Chair position={[1.5, 0, 2]} rotation={[0, -Math.PI / 2, 0]} id="chair-right" />

      {/* Radio/Music Area */}
      <Radio position={[4.5, 0.5, -3]} />
      <Speaker position={[5, 0, -2]} />
      <Speaker position={[5, 0, -4]} />

      {/* Decorative */}
      <Plant position={[-5, 0, 3]} />
      <Plant position={[5, 0, 4]} />
      <FloorLamp position={[5, 0, 0]} />
      <PictureFrame position={[0, 2, -4.9]} />
      <Bookshelf position={[-5, 1, 0]} />

      {/* Eterosoft Branding */}
      <EterosoftSign position={[0, 2.5, -4.9]} />
    </group>
  )
}

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[WIDTH, DEPTH]} />
      <meshStandardMaterial color="#8B7355" roughness={0.8} />
    </mesh>
  )
}

function Walls() {
  return (
    <group>
      {/* Back wall */}
      <mesh position={[0, HEIGHT / 2, -DEPTH / 2]} receiveShadow>
        <boxGeometry args={[WIDTH, HEIGHT, 0.1]} />
        <meshStandardMaterial color="#f5f0e8" roughness={0.9} />
      </mesh>

      {/* Front wall */}
      <mesh position={[0, HEIGHT / 2, DEPTH / 2]} receiveShadow>
        <boxGeometry args={[WIDTH, HEIGHT, 0.1]} />
        <meshStandardMaterial color="#f5f0e8" roughness={0.9} />
      </mesh>

      {/* Left wall */}
      <mesh position={[-WIDTH / 2, HEIGHT / 2, 0]} receiveShadow>
        <boxGeometry args={[0.1, HEIGHT, DEPTH]} />
        <meshStandardMaterial color="#f5f0e8" roughness={0.9} />
      </mesh>

      {/* Right wall */}
      <mesh position={[WIDTH / 2, HEIGHT / 2, 0]} receiveShadow>
        <boxGeometry args={[0.1, HEIGHT, DEPTH]} />
        <meshStandardMaterial color="#f5f0e8" roughness={0.9} />
      </mesh>
    </group>
  )
}

function Ceiling() {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, HEIGHT, 0]}>
      <planeGeometry args={[WIDTH, DEPTH]} />
      <meshStandardMaterial color="#ffffff" roughness={1} />
    </mesh>
  )
}

function Windows() {
  return (
    <group position={[0, 1.5, -4.95]}>
      {/* Main window */}
      <mesh>
        <boxGeometry args={[4, 2, 0.1]} />
        <meshStandardMaterial color="#87CEEB" transparent opacity={0.3} />
      </mesh>
      {/* Window frame */}
      <mesh position={[0, 0, 0.05]}>
        <boxGeometry args={[4.2, 2.2, 0.05]} />
        <meshStandardMaterial color="#5c4033" />
      </mesh>
      {/* Window divider */}
      <mesh position={[0, 0, 0.08]}>
        <boxGeometry args={[0.05, 2, 0.02]} />
        <meshStandardMaterial color="#5c4033" />
      </mesh>
      <mesh position={[0, 0, 0.08]}>
        <boxGeometry args={[4, 0.05, 0.02]} />
        <meshStandardMaterial color="#5c4033" />
      </mesh>
    </group>
  )
}

function Counter({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.9, 0.8]} />
        <meshStandardMaterial color="#5c4033" roughness={0.7} />
      </mesh>
      {/* Counter top */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[1.6, 0.05, 0.9]} />
        <meshStandardMaterial color="#2c2c2c" roughness={0.3} />
      </mesh>
    </group>
  )
}

function Speaker({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[0.3, 0.5, 0.3]} />
        <meshStandardMaterial color="#2c2c2c" roughness={0.5} />
      </mesh>
      {/* Speaker cone */}
      <mesh position={[0, 0, 0.16]}>
        <cylinderGeometry args={[0.1, 0.05, 0.02, 32]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
    </group>
  )
}

function Plant({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Pot */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.2, 0.15, 0.3, 16]} />
        <meshStandardMaterial color="#8B4513" roughness={0.8} />
      </mesh>
      {/* Plant (simplified) */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshStandardMaterial color="#228B22" roughness={0.9} />
      </mesh>
    </group>
  )
}

function FloorLamp({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Pole */}
      <mesh castShadow>
        <cylinderGeometry args={[0.03, 0.03, 1.8, 8]} />
        <meshStandardMaterial color="#2c2c2c" metalness={0.8} />
      </mesh>
      {/* Shade */}
      <mesh position={[0, 1, 0]}>
        <coneGeometry args={[0.25, 0.4, 16, 1, true]} />
        <meshStandardMaterial color="#f5f0e8" side={THREE.DoubleSide} transparent opacity={0.9} />
      </mesh>
      {/* Light bulb glow */}
      <mesh position={[0, 0.85, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#fff5e6" emissive="#fff5e6" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}

function PictureFrame({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Frame */}
      <mesh>
        <boxGeometry args={[2, 1.2, 0.05]} />
        <meshStandardMaterial color="#5c4033" />
      </mesh>
      {/* Canvas */}
      <mesh position={[0, 0, 0.03]}>
        <boxGeometry args={[1.8, 1, 0.01]} />
        <meshStandardMaterial color="#f5f0e8" />
      </mesh>
    </group>
  )
}

function Bookshelf({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Back panel */}
      <mesh>
        <boxGeometry args={[0.8, 2, 0.1]} />
        <meshStandardMaterial color="#5c4033" roughness={0.7} />
      </mesh>
      {/* Shelves */}
      {[0, 0.6, 1.2, 1.8].map((y, i) => (
        <mesh key={i} position={[0, y, 0.05]}>
          <boxGeometry args={[0.75, 0.04, 0.3]} />
          <meshStandardMaterial color="#5c4033" roughness={0.7} />
        </mesh>
      ))}
      {/* Books (simplified) */}
      <mesh position={[0, 0.35, 0.1]}>
        <boxGeometry args={[0.5, 0.25, 0.15]} />
        <meshStandardMaterial color="#e94560" />
      </mesh>
      <mesh position={[0.2, 0.95, 0.1]}>
        <boxGeometry args={[0.4, 0.2, 0.12]} />
        <meshStandardMaterial color="#16213e" />
      </mesh>
    </group>
  )
}

function EterosoftSign({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Sign board */}
      <mesh>
        <boxGeometry args={[2, 0.5, 0.05]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>
      {/* Eterosoft text representation (simplified) */}
      <mesh position={[0, 0, 0.03]}>
        <boxGeometry args={[1.5, 0.2, 0.01]} />
        <meshStandardMaterial color="#e94560" />
      </mesh>
    </group>
  )
}
