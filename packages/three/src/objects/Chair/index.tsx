'use client'

interface ChairProps {
  position: [number, number, number]
  rotation?: [number, number, number]
}

export function Chair({ position, rotation }: ChairProps) {
  const rot = rotation || [0, 0, 0]

  return (
    <group position={position} rotation={rot}>
      {/* Seat */}
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[0.5, 0.08, 0.5]} />
        <meshStandardMaterial color="#5c4033" roughness={0.7} />
      </mesh>

      {/* Back */}
      <mesh position={[0, 0.75, -0.2]} castShadow>
        <boxGeometry args={[0.5, 0.5, 0.08]} />
        <meshStandardMaterial color="#5c4033" roughness={0.7} />
      </mesh>

      {/* Legs */}
      {[
        [-0.2, 0, -0.2],
        [0.2, 0, -0.2],
        [-0.2, 0, 0.2],
        [0.2, 0, 0.2],
      ].map((pos, i) => (
        <mesh key={i} position={[pos[0], 0.2, pos[2]]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
          <meshStandardMaterial color="#2c2c2c" metalness={0.8} />
        </mesh>
      ))}
    </group>
  )
}
