import { motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

const images = [
  "/src/assets/gallery/1.jpg",
  "/src/assets/gallery/2.jpg",
  "/src/assets/gallery/3.jpg",
  "/src/assets/gallery/4.jpg",
  "/src/assets/gallery/5.jpg",
  "/src/assets/gallery/6.jpg",
]

const radius = 280

export default function GalleryCircular() {
  const [index, setIndex] = useState(0)
  const [isInteracting, setIsInteracting] = useState(false)
  const timer = useRef<number | null>(null)

  const mod = (n: number) => (n + images.length) % images.length

  // 🌀 auto rotate (kenangan muter sendiri)
  useEffect(() => {
    if (isInteracting) return

    timer.current = window.setInterval(() => {
      setIndex((i) => mod(i + 1))
    }, 3800)

    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [isInteracting])

  const handleDragEnd = (_: any, info: any) => {
    setIsInteracting(false)
    if (info.offset.x < -80) setIndex(mod(index + 1))
    if (info.offset.x > 80) setIndex(mod(index - 1))
  }

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 1 }}
        className="text-4xl glow mb-14 text-center"
      >
        Kenangan Kita 💞
      </motion.h2>

      <div className="relative w-[760px] max-w-full h-[460px] perspective-[1200px]">
        {images.map((src, i) => {
          const pos = mod(i - index)
          const angle = (pos / images.length) * Math.PI * 2

          const x = Math.sin(angle) * radius
          const z = Math.cos(angle)
          const scale = 0.55 + z * 0.45
          const opacity = 0.35 + z * 0.65
          const rotateY = -Math.sin(angle) * 25

          return (
            <motion.img
              key={i}
              src={src}
              draggable={false}
              className="
                absolute top-1/2 left-1/2
                w-56 h-80 object-cover
                rounded-3xl
                shadow-[0_25px_60px_rgba(0,0,0,0.45)]
                border border-white/20
              "
              style={{
                translateX: "-50%",
                translateY: "-50%",
              }}
              animate={{
                x,
                scale,
                opacity,
                rotateY,
                zIndex: Math.floor(z * 100),
              }}
              transition={{
                type: "spring",
                stiffness: 70,
                damping: 20,
              }}
              drag={i === index ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragStart={() => setIsInteracting(true)}
              onDragEnd={handleDragEnd}
            />
          )
        })}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ delay: 0.4 }}
        className="mt-10 opacity-80 text-center"
      >
        Diam sebentar… biarkan kenangan bicara 💗
      </motion.p>
    </section>
  )
}
