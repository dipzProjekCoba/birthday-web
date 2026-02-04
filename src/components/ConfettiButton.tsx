import confetti from "canvas-confetti"
import { motion } from "framer-motion"
import { useRef } from "react"

export default function ConfettiButton() {
  const btnRef = useRef<HTMLButtonElement>(null)

  const boom = () => {
    if (!btnRef.current) return

    const rect = btnRef.current.getBoundingClientRect()
    const x = (rect.left + rect.width / 2) / window.innerWidth
    const y = (rect.top + rect.height / 2) / window.innerHeight

    // 💥 burst utama
    confetti({
      particleCount: 140,
      spread: 80,
      startVelocity: 40,
      origin: { x, y },
      colors: ["#6d0f2b", "#b0174f", "#ff8fb3", "#ffd1dc"],
    })

    // 💗 drizzle pelan (after-feel)
    setTimeout(() => {
      confetti({
        particleCount: 90,
        spread: 160,
        startVelocity: 15,
        gravity: 0.7,
        scalar: 1.1,
        origin: { x, y },
        colors: ["#ff6fa1", "#ffb3d9"],
      })
    }, 220)
  }

  return (
    <motion.button
      ref={btnRef}
      onClick={boom}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.94 }}
      animate={{
        boxShadow: [
          "0 0 18px rgba(255,120,170,0.4)",
          "0 0 45px rgba(255,120,170,0.9)",
          "0 0 18px rgba(255,120,170,0.4)",
        ],
      }}
      transition={{
        duration: 2.4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="
        px-10 py-4 rounded-full
        bg-gradient-to-r from-[#6d0f2b] to-[#b0174f]
        text-white text-lg font-semibold tracking-wide
        shadow-[0_15px_40px_rgba(0,0,0,0.45)]
        backdrop-blur
      "
    >
      💗 Untuk Vanesa
    </motion.button>
  )
}
