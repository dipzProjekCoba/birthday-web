import React, { useLayoutEffect, useRef } from "react"
import gsap from "gsap"

export default function BirthdayMessage() {
  const ref = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    gsap.fromTo(
      el,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.9,
        ease: "elastic.out(1, 0.6)",
        delay: 0.2
      }
    )
  }, [])

  return (
    <section className="h-screen flex items-center justify-center px-6">
      <div ref={ref} className="text-center">
        <h1 className="text-6xl md:text-7xl font-romantic glow">Selamat Ulang Tahun 🎂</h1>
        <p className="mt-4 opacity-90">Semoga hari ini dipenuhi kejutan manis. Love you.</p>
      </div>
    </section>
  )
}
