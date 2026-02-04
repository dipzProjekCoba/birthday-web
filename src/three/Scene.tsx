import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { useRef } from "react"
import * as THREE from "three"
import HeartModel from "./HeartModel"
import CometField from "./CometField"

function ResponsiveHeart() {
  const group = useRef<THREE.Group>(null!)
  // Mengambil ukuran layar (viewport) agar kita tahu batas tepi
  const { viewport } = useThree()
  
  const targetPos = useRef(new THREE.Vector3(0, 0, 0))
  const targetRot = useRef(new THREE.Vector3(0, 0, 0))

  useFrame(({ clock }) => {
    const scrollY = window.scrollY
    const t = clock.getElapsedTime()

    // Batas aman agar hati tidak keluar layar (dikurangi sedikit padding)
    const boundsX = viewport.width / 2.5
    const boundsY = viewport.height / 2.5

    if (scrollY < 10) {
      // --- POSISI AWAL (TENGAH) ---
      // Jika user ada di paling atas halaman, kembalikan ke tengah
      targetPos.current.set(0, 0, 0)
      targetRot.current.set(0, 0, 0)
    } else {
      // --- SAAT SCROLL (RANDOM TERBATAS) ---
      
      const scrollFactor = scrollY * 0.003 // Kecepatan perubahan posisi berdasarkan scroll

      // Rumus Chaos yang Terbatas (Bounded Chaos):
      // Menggunakan kombinasi Sin & Cos dengan frekuensi berbeda (bilangan prima)
      // agar polanya tidak berulang tapi tetap mulus.
      
      const x = Math.sin(scrollFactor * 3) * boundsX + Math.cos(scrollFactor * 7) * (boundsX * 0.3)
      const y = Math.cos(scrollFactor * 4) * boundsY + Math.sin(scrollFactor * 5) * (boundsY * 0.3)
      
      // Z axis bergerak sedikit maju mundur untuk kedalaman
      const z = Math.sin(scrollFactor * 2) * 1.5

      targetPos.current.set(x, y, z)

      // Rotasi yang mengikuti "flow" gerakan
      targetRot.current.set(
        scrollY * 0.005,           // Terus berputar pelan di sumbu X
        scrollFactor * 2,          // Spin di sumbu Y
        Math.sin(scrollFactor) * 0.5 // Miring kiri-kanan
      )
    }

    // --- SMOOTHING (LERP) ---
    // Gunakan lerp agar perpindahan tidak kaku saat scroll cepat
    const smoothFactor = 0.05 
    
    group.current.position.lerp(targetPos.current, smoothFactor)
    
    // Interpolasi rotasi
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetRot.current.x, smoothFactor)
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetRot.current.y, smoothFactor)
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, targetRot.current.z, smoothFactor)
  })

  return (
    <group ref={group}>
      <HeartModel />
    </group>
  )
}

export default function Scene() {
  return (
    <div style={{ height: "100vh", width: "100%", position: "fixed", top: 0, left: 0, zIndex: -1 }}>
      <Canvas 
        camera={{ position: [0, 0, 5], fov: 45 }} // FOV diperkecil sedikit agar objek di pinggir tidak terdistorsi
        dpr={[1, 2]} 
      >
        <color attach="background" args={["#050505"]} />
        <fog attach="fog" args={["#050505", 5, 18]} />

        {/* Lighting Cinematic */}
        <ambientLight intensity={0.5} />
        <spotLight 
          position={[5, 10, 7]} 
          angle={0.5} 
          penumbra={1} 
          intensity={2.5} 
          color="#ffc4dd" 
        />
        {/* Tambahan Rim Light dari belakang agar bentuk hati lebih tegas */}
        <spotLight position={[0, 0, -5]} intensity={3} color="#ff0040" distance={10} />
        <pointLight position={[-3, -3, 2]} intensity={1.5} color="#4400ff" />

        <CometField />
        <ResponsiveHeart />
      </Canvas>
    </div>
  )
}