import { useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as THREE from "three"

const COUNT = 80

export default function CometField() {
  const points = useRef<THREE.Points>(null!)

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const positions = new Float32Array(COUNT * 3)

    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = Math.random() * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10
    }

    g.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    return g
  }, [])

  useFrame((_, delta) => {
    const pos = points.current!.geometry.attributes.position.array as Float32Array

    for (let i = 0; i < COUNT; i++) {
      pos[i * 3 + 1] -= delta * 3.5
      pos[i * 3] -= delta * 0.8

      if (pos[i * 3 + 1] < -10) {
        pos[i * 3 + 1] = 10
        pos[i * 3] = (Math.random() - 0.5) * 20
      }
    }

    points.current!.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        color="#ffb3c7"
        size={0.08}
        transparent
        opacity={0.6}
        depthWrite={false}
      />
    </points>
  )
}
