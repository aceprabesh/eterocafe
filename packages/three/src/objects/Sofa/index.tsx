'use client'

interface SofaProps {
  position: [number, number, number]
  rotation?: [number, number, number]
}

export function Sofa({ position, rotation }: SofaProps) {
  const rot = rotation || [0, 0, 0]

  return (
    <group position={position} rotation={rot}>
      {/* Base */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <boxGeometry args={[2.5, 0.5, 1]} />
        <meshStandardMaterial color="#4a4a4a" roughness={0.8} />
      </mesh>

      {/* Back */}
      <mesh position={[0, 0.7, -0.4]} castShadow>
        <boxGeometry args={[2.5, 0.6, 0.3]} />
        <meshStandardMaterial color="#4a4a4a" roughness={0.8} />
      </mesh>

      {/* Left arm */}
      <mesh position={[-1.2, 0.5, 0]} castShadow>
        <boxGeometry args={[0.2, 0.5, 1]} />
        <meshStandardMaterial color="#4a4a4a" roughness={0.8} />
      </mesh>

      {/* Right arm */}
      <mesh position={[1.2, 0.5, 0]} castShadow>
        <boxGeometry args={[0.2, 0.5, 1]} />
        <meshStandardMaterial color="#4a4a4a" roughness={0.8} />
      </mesh>

      {/* Cushions */}
      <mesh position={[-0.6, 0.55, 0.05]} castShadow>
        <boxGeometry args={[0.8, 0.15, 0.8]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.9} />
      </mesh>
      <mesh position={[0.6, 0.55, 0.05]} castShadow>
        <boxGeometry args={[0.8, 0.15, 0.8]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.9} />
      </mesh>

      {/* Decorative pillows */}
      <mesh position={[-1, 0.65, 0.2]} castShadow>
        <boxGeometry args={[0.3, 0.25, 0.1]} />
        <meshStandardMaterial color="#e94560" roughness={0.9} />
      </mesh>
      <mesh position={[1, 0.65, 0.2]} castShadow>
        <boxGeometry args={[0.3, 0.25, 0.1]} />
        <meshStandardMaterial color="#16213e" roughness={0.9} />
      </mesh>
    </group>
  )
}
