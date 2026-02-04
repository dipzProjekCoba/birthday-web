import { useFrame } from "@react-three/fiber"
import { MeshDistortMaterial } from "@react-three/drei"
import { useRef, useMemo, useState } from "react"
import * as THREE from "three"

export default function HeartModel() {
  const mesh = useRef<THREE.Mesh>(null!)
  const material = useRef<any>(null)
  const [entered, setEntered] = useState(false)

  const geometry = useMemo(() => {
    const shape = new THREE.Shape()
    // Menggambar bentuk hati
    shape.moveTo(0, 0.8)
    shape.bezierCurveTo(1.2, 1.6, 2.4, 0.4, 0, -1.6)
    shape.bezierCurveTo(-2.4, 0.4, -1.2, 1.6, 0, 0.8)

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.4,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.1,
      bevelSegments: 20,
    })
  }, [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()

    // --- UKURAN AWAL SEDIKIT DIPERBESAR ---
    const targetScale = 0.35 // sebelumnya 0.18
    const scaleFactor = entered ? targetScale : 0.01

    const pulse = Math.sin(t * 2.5) * 0.015

    mesh.current.scale.lerp(
      new THREE.Vector3(
        scaleFactor + pulse,
        scaleFactor + pulse,
        scaleFactor + pulse
      ),
      0.1
    )

    mesh.current.rotation.y = Math.sin(t * 1) * 0.2

    if (!entered && material.current) {
      material.current.emissiveIntensity += 0.02
      if (material.current.emissiveIntensity >= 0.5) {
        setEntered(true)
      }
    }
  })

  return (
    <mesh ref={mesh} geometry={geometry}>
      <MeshDistortMaterial
        ref={material}
        color="#ff6b95"
        emissive="#ff0040"
        emissiveIntensity={0}
        roughness={0.05}
        metalness={0.7}
        clearcoat={1}
        clearcoatRoughness={0.05}
        distort={0.12}
        speed={2}
      />
    </mesh>
  )
}
