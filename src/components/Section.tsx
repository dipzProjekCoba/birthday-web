import { motion } from "framer-motion"
import { ReactNode } from "react"

export default function Section({ children }: { children: ReactNode }) {
  return (
    <motion.section
      className="min-h-screen flex items-center justify-center px-6"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -80 }}
      transition={{
        duration: 1.1,
        ease: "easeOut",
      }}
      viewport={{
        once: false,   // 🔥 penting: biar bisa masuk-keluar
        margin: "-120px",
      }}
    >
      {children}
    </motion.section>
  )
}
