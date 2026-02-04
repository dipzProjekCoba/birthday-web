import { motion } from "framer-motion"

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 1,
    },
  },
}

const line = {
  hidden: {
    opacity: 0,
    clipPath: "inset(0 100% 0 0)",
    filter: "blur(2px)",
  },
  visible: {
    opacity: 1,
    clipPath: "inset(0 0% 0 0)",
    filter: "blur(0px)",
    transition: {
      duration: 1.8,
      ease: "easeInOut",
    },
  },
}

export default function LoveLetter() {
  return (
    <motion.section
      className="min-h-screen flex items-center justify-center px-6"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, margin: "-150px" }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="
          max-w-3xl w-full
          bg-white/5 backdrop-blur-2xl
          rounded-[2.5rem]
          p-10 md:p-14
          shadow-[0_40px_120px_rgba(0,0,0,0.65)]
          border border-white/10
        "
        initial={{ scale: 0.96 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: false }}
      >
        {/* TITLE */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-rose-300 mb-12 text-center glow"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: false }}
        >
          Untuk Vanesa
        </motion.h2>

        {/* LETTER */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="space-y-10 text-rose-100 text-lg md:text-xl leading-relaxed"
          style={{
            fontFamily: `"Dancing Script", cursive`,
            letterSpacing: "0.035em",
          }}
        >
          <motion.p variants={line}>
            Vanesa…
            <br />
            aku gak tau sejak kapan,
            tapi rasanya pelan-pelan
            kamu jadi rumah
            di kepala dan hati aku.
          </motion.p>

          <motion.p variants={line}>
            Kamu hadir bukan buat bikin hidup aku sempurna,
            tapi bikin semua yang berantakan
            jadi terasa layak diperjuangkan.
          </motion.p>

          <motion.p variants={line}>
            Ada hari di mana aku capek,
            ragu,
            dan pengen diem aja.
            Tapi anehnya…
            mikirin kamu
            cukup buat aku bertahan.
          </motion.p>

          <motion.p variants={line}>
            Di ulang tahun kamu ini,
            aku cuma mau kamu tau satu hal kecil
            yang mungkin jarang aku ucapin:
            <br />
            <span className="text-rose-300 font-semibold">
              kamu penting.
            </span>
            <br />
            bukan cuma buat hari ini,
            tapi buat banyak hari ke depan.
          </motion.p>

          <motion.p variants={line}>
            Kalau suatu hari kamu ngerasa sendirian,
            atau ngerasa gak cukup,
            semoga kamu inget…
            ada aku,
            yang diam-diam selalu milih kamu,
            bahkan saat kamu gak sadar.
          </motion.p>

          <motion.p
            variants={line}
            className="text-right mt-14 text-rose-300 font-semibold"
          >
            — dari seseorang yang mencintaimu,
            <br />
            dengan tenang 🤍
          </motion.p>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
