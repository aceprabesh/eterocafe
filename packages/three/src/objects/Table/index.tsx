'use client'

interface TableProps {
  position: [number, number, number]
}

export function Table({ position }: TableProps) {
  return (
    <group position={position}>
      {/* Table top */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.6, 0.6, 0.05, 32]} />
        <meshStandardMaterial color="#5c4033" roughness={0.6} />
      </mesh>

      {/* Leg */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.4, 16]} />
        <meshStandardMaterial color="#2c2c2c" metalness={0.8} />
      </mesh>

      {/* Base */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.04, 32]} />
        <meshStandardMaterial color="#2c2c2c" metalness={0.8} />
      </mesh>
    </group>
  )
}
