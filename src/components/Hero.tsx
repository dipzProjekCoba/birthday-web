import { motion } from "framer-motion"

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 2.4, ease: "easeInOut" },
      opacity: { duration: 0.4 },
    },
  },
}

export default function Hero() {
  return (
    <div className="text-center space-y-10">
      {/* ✍️ HANDWRITE VANESA */}
      <motion.svg
        width="420"
        height="120"
        viewBox="0 0 420 120"
        className="mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-100px" }}
      >
        <motion.path
          d="M40 80 
             C70 20, 120 20, 150 80
             C170 120, 210 120, 240 80
             C260 20, 310 20, 350 80"
          fill="none"
          stroke="#ff9fbd"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={draw}
        />
        <motion.text
          x="210"
          y="85"
          textAnchor="middle"
          fontSize="52"
          fill="#ffb3c7"
          style={{ fontFamily: "Dancing Script, cursive" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          Vanesa
        </motion.text>
      </motion.svg>

      <motion.p
        className="text-rose-200 text-lg md:text-xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        viewport={{ once: false }}
      >
        Hari ini bukan cuma tentang ulang tahun…
        <br />
        tapi tentang kamu 💗
      </motion.p>
    </div>
  )
}
