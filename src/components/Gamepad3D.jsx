import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Float } from "@react-three/drei"
import { useRef } from "react"

function Gamepad() {
  const group = useRef()

  useFrame(() => {
    if (group.current) {
      group.current.rotation.y += 0.003
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={1.5}>
      <group ref={group}>

        {/* Main Body */}
        <mesh>
          <boxGeometry args={[3, 1, 1.5]} />
          <meshStandardMaterial color="#111827" metalness={0.6} roughness={0.3} />
        </mesh>

        {/* Left Grip */}
        <mesh position={[-1.6, -0.3, 0]}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshStandardMaterial color="#1f2937" metalness={0.6} roughness={0.3} />
        </mesh>

        {/* Right Grip */}
        <mesh position={[1.6, -0.3, 0]}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshStandardMaterial color="#1f2937" metalness={0.6} roughness={0.3} />
        </mesh>

        {/* Buttons */}
        <mesh position={[0.8, 0.3, 0.6]}>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={0.6} />
        </mesh>

        <mesh position={[1.1, 0.1, 0.6]}>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.6} />
        </mesh>

      </group>
    </Float>
  )
}

const Gamepad3D = () => {
  return (
    <Canvas style={{ height: 400 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <Gamepad />
      <OrbitControls enableZoom={false} />
    </Canvas>
  )
}

export default Gamepad3D
