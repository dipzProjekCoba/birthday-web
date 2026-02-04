import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"

export default function Intro() {
  const navigate = useNavigate()

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#2a020f] via-[#4a0c24] to-[#16070c]"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
    >
      <div className="text-center px-6">
        <motion.h1
          className="text-4xl font-serif text-pink-100 mb-6"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Untuk seseorang yang spesial 💖
        </motion.h1>

        <motion.p
          className="text-pink-200 mb-10"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Siap masuk ke dunia kecil penuh cinta?
        </motion.p>

        <motion.button
            animate={{
                scale: [1, 1.08, 1],
                boxShadow: [
                "0 0 20px rgba(255,105,180,0.5)",
                "0 0 40px rgba(255,105,180,0.9)",
                "0 0 20px rgba(255,105,180,0.5)",
                ],
            }}
            transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/home")}
            className="px-12 py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white text-lg font-semibold"
            >
            💖 Buka untuk Vanesa 💖
        </motion.button>

      </div>
    </motion.div>
  )
}
