import { Canvas, useFrame } from "@react-three/fiber"
import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei"
import { useRef } from "react"

function Orb() {
  const mesh = useRef()

  useFrame(() => {
    if (mesh.current) {
      mesh.current.rotation.y += 0.003
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Sphere args={[1.5, 64, 64]} ref={mesh}>
        <MeshDistortMaterial
          color="#3b7ced"
          distort={0.4}
          speed={2}
          roughness={0}
        />
      </Sphere>
    </Float>
  )
}

const AbstractOrb = () => {
  return (
    <Canvas style={{ height: 400 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} />
      <Orb />
    </Canvas>
  )
}

export default AbstractOrb
