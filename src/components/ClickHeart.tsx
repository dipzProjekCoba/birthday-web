import React from "react"
import { motion } from "framer-motion"

type Props = {
  x: number
  y: number
}

export default function ClickHeart({ x, y }: Props) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 1, y: 0 }}
      animate={{ scale: 1.8, opacity: 0, y: -40 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        position: "fixed",
        left: x,
        top: y,
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        zIndex: 60
      }}
    >
      <div style={{ fontSize: 22 }}>💗</div>
    </motion.div>
  )
}
