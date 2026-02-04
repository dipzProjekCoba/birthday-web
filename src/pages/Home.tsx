import Scene from "../three/Scene"
import MusicToggle from "../components/MusicToggle"
import Hero from "../components/Hero"
import BirthdayMessage from "../components/BirthdayMessage"
import GalleryCircular from "../components/GalleryCircular"
import LoveLetter from "../components/LoveLetter"
import Memories from "../components/Memories"
import Section from "../components/Section"
import ConfettiButton from "../components/ConfettiButton"
import { motion } from "framer-motion"

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#12060b] overflow-x-hidden">

      {/* 🌌 3D BACKGROUND */}
      <div className="fixed inset-0 z-0">
        <Scene />
      </div>

      {/* ✨ LOVE DUST */}
      <div className="love-dots" />

      {/* 🔊 MUSIC */}
      <div className="fixed top-4 right-4 z-50">
        <MusicToggle />
      </div>

      {/* 💗 TOMBOL VANESA — FIXED + HIDUP */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
        className="
          fixed bottom-8 left-1/2 -translate-x-1/2
          z-50 pointer-events-auto
        "
      >
        <ConfettiButton />
      </motion.div>

      {/* 📜 CONTENT */}
      <main className="relative z-10">

        <section className="min-h-screen flex items-center justify-center px-4">
          <Hero />
        </section>

        <Section>
          <BirthdayMessage />
        </Section>

        <Section>
          <GalleryCircular />
        </Section>

        <Section>
          <LoveLetter />
        </Section>

        <Section>
          <Memories />
        </Section>

      </main>
    </div>
  )
}
